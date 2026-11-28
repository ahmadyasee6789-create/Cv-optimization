import json
import logging
from datetime import datetime, timezone

from sqlalchemy.orm import Session

from app.database.database import SessionLocal
from app.models.applications import Application
from app.models.application_event import ApplicationEvent

from app.services.ollama_service import generate
from app.services.text_extraction import extract_text
from app.schemas.llm import ScreeningOutput


logger = logging.getLogger(__name__)


# ============================================================
# AI SCREENING
# ============================================================

def run_ai_screening(application_id: int) -> None:
    """
    Complete AI screening workflow.

    pending
        ↓
    processing
        ↓
    extract resume
        ↓
    compare resume with job
        ↓
    Ollama
        ↓
    validate result
        ↓
    completed

    On failure:

    processing
        ↓
    failed
    """

    db: Session = SessionLocal()

    try:
        # ====================================================
        # 1. GET APPLICATION
        # ====================================================

        application = (
            db.query(Application)
            .filter(
                Application.id == application_id
            )
            .first()
        )

        if not application:
            logger.error(
                "Application %s not found",
                application_id,
            )
            return

        # ====================================================
        # 2. PREVENT DUPLICATE SCREENING
        # ====================================================

        if application.ai_screening_status == "completed":
            logger.info(
                "Application %s already screened",
                application_id,
            )
            return

        # ====================================================
        # 3. MARK PROCESSING
        # ====================================================

        application.ai_screening_status = "processing"

        db.commit()

        logger.info(
            "AI screening started for application %s",
            application_id,
        )

        # ====================================================
        # 4. GET JOB
        # ====================================================

        job = application.job

        if not job:
            raise ValueError(
                f"Job not found for application "
                f"{application_id}"
            )

        # ====================================================
        # 5. GET JOB DESCRIPTION
        # ====================================================

        job_description = getattr(
            job,
            "description",
            None,
        )

        if not job_description:
            raise ValueError(
                f"Job {job.id} has no description"
            )

        # ====================================================
        # 6. GET RESUME
        # ====================================================

        resume_path = application.resume_url

        if not resume_path:
            raise ValueError(
                f"No resume found for application "
                f"{application_id}"
            )

        # ====================================================
        # 7. EXTRACT RESUME TEXT
        # ====================================================

        resume_text = extract_text(
            resume_path
        )

        if not resume_text or not resume_text.strip():
            raise ValueError(
                f"Could not extract resume text "
                f"for application {application_id}"
            )

        # ====================================================
        # 8. SEND TO AI
        # ====================================================

        ai_result = screen_candidate_with_ai(
            resume_text=resume_text,
            job_description=job_description,
        )

        # ====================================================
        # 9. VALIDATE AI RESULT
        # ====================================================

        validated = validate_ai_result(
            ai_result
        )

        # ====================================================
        # 10. SAVE RESULT
        # ====================================================

        application.ai_score = validated["score"]

        application.ai_recommendation = (
            validated["recommendation"]
        )

        application.ai_analysis = (
            validated["analysis"]
        )

        application.ai_screening_status = "completed"

        application.ai_screened_at = datetime.now(
            timezone.utc
        )

        # ====================================================
        # 11. CREATE TIMELINE EVENT
        # ====================================================

        event = ApplicationEvent(
            application_id=application.id,
            performed_by=None,
            event_type="ai_screening_completed",
            from_status=application.status,
            to_status=application.status,
            event_data={
                "ai_score": validated["score"],
                "recommendation": (
                    validated["recommendation"]
                ),
            },
        )

        db.add(event)

        # ====================================================
        # 12. COMMIT
        # ====================================================

        db.commit()

        logger.info(
            "AI screening completed for application %s "
            "with score %s",
            application_id,
            validated["score"],
        )

    except Exception as exc:

        logger.exception(
            "AI screening failed for application %s",
            application_id,
        )

        # -----------------------------------------------
        # Rollback current transaction
        # -----------------------------------------------

        db.rollback()

        try:
            application = (
                db.query(Application)
                .filter(
                    Application.id == application_id
                )
                .first()
            )

            if application:

                application.ai_screening_status = "failed"

                event = ApplicationEvent(
                    application_id=application.id,
                    performed_by=None,
                    event_type="ai_screening_failed",
                    from_status=application.status,
                    to_status=application.status,
                    event_data={
                        "error": str(exc),
                    },
                )

                db.add(event)

                db.commit()

        except Exception:

            db.rollback()

            logger.exception(
                "Failed to save AI screening failure "
                "for application %s",
                application_id,
            )

    finally:

        db.close()


# ============================================================
# SEND RESUME + JOB TO AI
# ============================================================

def screen_candidate_with_ai(
    resume_text: str,
    job_description: str,
) -> dict:

    prompt = f"""
You are an AI recruitment screening assistant.

Evaluate the candidate's resume against the job description.

IMPORTANT RULES:

1. Evaluate ONLY job-related qualifications.
2. Use ONLY information explicitly present in the resume.
3. Never invent experience, skills, education, or certifications.
4. Do not consider protected characteristics.
5. Do not infer protected characteristics.
6. Do not make a final hiring decision.
7. Provide an objective qualification assessment.
8. Return ONLY valid JSON.
9. Do not return markdown.
10. Do not return ```json.
11. Score the candidate from 0 to 100.

JOB DESCRIPTION:
----------------
{job_description}

CANDIDATE RESUME:
-----------------
{resume_text}

Return exactly this structure:

{{
    "score": 0,
    "recommendation": "strong_match",
    "analysis": {{
        "summary": "",
        "skills_match": 0,
        "experience_match": 0,
        "education_match": 0,
        "strengths": [],
        "missing_skills": [],
        "concerns": []
    }}
}}

Allowed recommendation values:

strong_match
good_match
weak_match
not_a_match

Rules for scores:

score:
0-100

skills_match:
0-100

experience_match:
0-100

education_match:
0-100

All scores must be integers.
"""

    raw_response = generate(prompt)

    return parse_screening_response(
        raw_response
    )


# ============================================================
# PARSE OLLAMA RESPONSE
# ============================================================

def parse_screening_response(
    raw_response: str,
) -> dict:

    if not raw_response:
        raise ValueError(
            "AI returned an empty response"
        )

    cleaned = raw_response.strip()

    # --------------------------------------------------------
    # Remove markdown code fences if Ollama ignores prompt
    # --------------------------------------------------------

    if cleaned.startswith("```"):

        cleaned = cleaned.replace(
            "```json",
            "",
            1,
        )

        cleaned = cleaned.replace(
            "```",
            "",
        )

        cleaned = cleaned.strip()

    # --------------------------------------------------------
    # Parse JSON
    # --------------------------------------------------------

    try:

        result = ScreeningOutput.model_validate_json(cleaned).model_dump()

    except json.JSONDecodeError as exc:

        logger.error(
            "Invalid JSON from AI: %s",
            raw_response,
        )

        raise ValueError(
            "AI returned invalid JSON"
        ) from exc

    return result


# ============================================================
# VALIDATE AI RESPONSE
# ============================================================

def validate_ai_result(
    result: dict,
) -> dict:

    if not isinstance(result, dict):
        raise ValueError(
            "AI returned an invalid object"
        )

    # ========================================================
    # SCORE
    # ========================================================

    score = result.get("score")

    if not isinstance(score, (int, float)):
        raise ValueError(
            "AI score is missing or invalid"
        )

    score = int(round(score))

    if not 0 <= score <= 100:
        raise ValueError(
            "AI score must be between 0 and 100"
        )

    # ========================================================
    # RECOMMENDATION
    # ========================================================

    recommendation = result.get(
        "recommendation"
    )

    allowed_recommendations = {
        "strong_match",
        "good_match",
        "weak_match",
        "not_a_match",
    }

    if recommendation not in allowed_recommendations:
        raise ValueError(
            "Invalid AI recommendation"
        )

    # ========================================================
    # ANALYSIS
    # ========================================================

    analysis = result.get("analysis")

    if not isinstance(analysis, dict):
        raise ValueError(
            "AI analysis must be an object"
        )

    # ========================================================
    # SUB-SCORES
    # ========================================================

    for field in [
        "skills_match",
        "experience_match",
        "education_match",
    ]:

        value = analysis.get(field)

        if not isinstance(value, (int, float)):
            raise ValueError(
                f"Invalid {field}"
            )

        if not 0 <= value <= 100:
            raise ValueError(
                f"{field} must be between 0 and 100"
            )

        analysis[field] = int(round(value))

    # ========================================================
    # LIST FIELDS
    # ========================================================

    for field in [
        "strengths",
        "missing_skills",
        "concerns",
    ]:

        value = analysis.get(field)

        if not isinstance(value, list):
            raise ValueError(
                f"{field} must be a list"
            )

    return {
        "score": score,
        "recommendation": recommendation,
        "analysis": analysis,
    }
