from app.database.redis import redis_client
from app.workers.redis_queue import acknowledge, claim, requeue_inflight
from app.services.redis_locks import acquire_lock, release_lock
from app.database.database import SessionLocal
from app.models.resume import Resume

from app.services.text_extraction import extract_text
from app.services.resume_parser import parse_resume
from app.services.ollama_parser import ollama_parse
from app.services.rule_checker import validate_resume
from app.services.ollama_ats import analyze_resume_ats


def process_cv(resume_id, lock_token=None):
    db = SessionLocal()

    lock_key = f"analysis:processing:{resume_id}"
    if lock_token is None:
        lock_token = acquire_lock(lock_key)
        if lock_token is None:
            return

    try:
        # ------------------------------------------------
        # 1. Get resume
        # ------------------------------------------------

        print(f"Processing resume: {resume_id}")

        resume = db.query(Resume).filter(
            Resume.id == resume_id
        ).first()

        if not resume:
            print(f"Resume {resume_id} not found.")
            return

        print("Resume found")

        # ------------------------------------------------
        # 2. Extract CV text
        # ------------------------------------------------

        print("Extracting CV text...")

        text = extract_text(resume.file_path)

        print("Text extracted")

        # ------------------------------------------------
        # 3. Parse resume
        # ------------------------------------------------

        print("Parsing resume...")

        contact_data = parse_resume(text)

        print("Resume parsed")

        # ------------------------------------------------
        # 4. Ollama parsing
        # ------------------------------------------------

        print("Running Ollama parser...")

        ollama_data = ollama_parse(text)

        parsed_data = dict(ollama_data)
        for field in ("name", "email", "phone", "linkedin", "github"):
            if not parsed_data.get(field):
                parsed_data[field] = contact_data.get(field)

        print("Ollama parsing completed")

        # ------------------------------------------------
        # 5. Rule validation
        # ------------------------------------------------

        print("Validating resume...")

        validation = validate_resume(parsed_data)

        print("Validation completed")

        # ------------------------------------------------
        # 6. ATS analysis
        # ------------------------------------------------

        print("Running ATS analysis...")

        analysis = analyze_resume_ats(
            parsed_data,
            resume.job_description
        )

        print("ATS analysis completed")

        # ------------------------------------------------
        # 7. Save results
        # ------------------------------------------------

        print("Saving analysis...")

        resume.parsed_data = parsed_data
        resume.extracted_text = text

        resume.analysis_result = {
            "ollama": ollama_data,
            "validation": validation,
            "ats": analysis
        }

        db.commit()
        redis_client.delete(f"resume:analysis:{resume.id}")

        print("Analysis saved successfully")

    except Exception as e:

        db.rollback()

        print(
            f"Error processing resume {resume_id}: {e}"
        )

    finally:

        release_lock(lock_key, lock_token)

        db.close()
def run_worker():
    print("CV worker started...")
    requeue_inflight("cv_jobs", "cv_jobs:processing")

    while True:

      try:

        payload = claim("cv_jobs", "cv_jobs:processing", timeout=30)

        if payload:

            print(
                f"Received job: resume {resume_id}"
            )

            resume_id, lock_token = payload.split(":", 1) if ":" in payload else (payload, None)
            process_cv(int(resume_id), lock_token)
            acknowledge("cv_jobs:processing", payload)

      except Exception as e:

        print(f"Worker error: {e}")
if __name__ == "__main__":
    run_worker()
