import json
from app.services.ollama_service import generate
from app.schemas.llm import ATSOutput


def analyze_resume_ats(
    parsed_resume: dict,
    job_description: str | None = None
) -> dict:

    job_section = f"""
JOB DESCRIPTION

{job_description}
""" if job_description else """
No job description was provided.
Perform a general ATS evaluation only.
"""

    prompt = f"""
You are a resume quality and job relevance evaluator.
Assess the provided resume using the specified rubric.
Base your evaluation only on the supplied information.
Do not invent experience, skills, or qualifications.
=========================
RESUME
=========================

{json.dumps(parsed_resume, indent=2)}

=========================
{job_section}
=========================

Evaluate the resume using these criteria.

1. Contact Information (10)
- Full name
- Email
- Phone
- Address
- LinkedIn (optional)

2. Professional Summary (10)
- Clear
- Professional
- Relevant
- ATS friendly

3. Skills (20)
- Technical skills
- Soft skills
- Industry skills
- Keyword coverage

4. Work Experience (25)
- Relevant experience
- Action verbs
- Achievements
- Quantified impact
- Bullet quality

5. Education (10)
- Degree
- Institution
- Dates

6. Projects (15)
- Relevant projects
- Technologies used
- Descriptions
- Impact

7. Resume Completeness (10)
- No missing sections
- Good formatting
- ATS readability
- Consistency

----------------------------------------------------

IF A JOB DESCRIPTION IS PROVIDED:

Also evaluate

- Resume relevance to the job
- Skill alignment
- Experience alignment
- Missing technologies
- Missing keywords
- Missing certifications
- Missing responsibilities
- Recommend improvements to better match the job

----------------------------------------------------

SCORING

Overall Score:
0-100

If a job description exists also provide

Job Match Score:
0-100

----------------------------------------------------

Return ONLY valid JSON.

Do NOT return markdown.

Do NOT wrap in ```json

Do NOT explain anything.

Response format:

{{
    "overall_score": 0,

    "job_match_score": 0,

    "breakdown": {{
        "contact": 0,
        "summary": 0,
        "skills": 0,
        "experience": 0,
        "education": 0,
        "projects": 0,
        "completeness": 0
    }},

    "missing_keywords": [],

    "matched_keywords": [],

    "strengths": [],

    "weaknesses": [],

    "suggestions": [],

    "section_feedback": {{
        "summary": "",
        "skills": "",
        "experience": "",
        "education": "",
        "projects": ""
    }}
}}

Return ONLY the JSON.
"""

    response = generate(prompt)

    try:
        return ATSOutput.model_validate_json(response).model_dump()
    except json.JSONDecodeError:
        raise RuntimeError("Ollama returned invalid JSON.")
