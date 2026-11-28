from app.services.ollama_service import generate
from app.schemas.llm import OptimizedResumeOutput
import json
def optimize_resume_ai(parsed_data:dict,analysis:dict):
    prompt=f"""
    You are an expert ATS resume writer.

Your task is to improve the resume.

Rules:
- Keep all information truthful.
- Do not invent jobs, skills, projects, certifications, or education.
- Improve grammar and readability.
- Strengthen the professional summary.
- Rewrite experience using strong action verbs.
- Keep technical skills relevant.
- Preserve all factual information.
- Return ONLY valid JSON.
- Preserve dates exactly as provided.
- Do not modify employment dates.
- Do not change company names.
- Do not change job titles unless correcting capitalization.
- Never change the email address.
- Never change the phone number.
- Never change LinkedIn or GitHub URLs.
- Copy these fields exactly as they appear.
If a value is missing, use an empty string "" instead of null or None.
CRITICAL RULES:

1. Do NOT invent any information.
2. Do NOT add:
   - work experience
   - internships
   - companies
   - projects
   - skills
   - certifications
   - education
3. Only rewrite existing text to improve grammar, clarity, and ATS optimization.
4. Preserve these fields EXACTLY:
- personal.full_name
- personal.email
- personal.phone
- personal.location
- personal.linkedin
- personal.github
5. If a string field is empty, return "".
6. If an array field has no data, return [].
7. Never return null or None.
8. Never use None, True, or False.
9. Return ONLY a valid JSON object.
10. Do not include markdown, explanations, or code fences.
Return ONLY valid JSON using exactly this schema:

{{
  "personal": {{
    "full_name": "",
    "job_title": "",
    "email": "",
    "phone": "",
    "location": "",
    "linkedin": "",
    "github": ""
  }},
  "summary": "",
  "experience": [],
  "education": [],
  "skills": [],
  "projects": [],
  "certifications": []
}}

Current Resume:
{parsed_data}

Analysis:
{analysis}

"""
    response = generate(prompt)
    response = response.strip()

    if response.startswith("```json"):
        response = response.removeprefix("```json").strip()

    if response.startswith("```"):
        response = response.removeprefix("```").strip()

    if response.endswith("```"):
        response = response.removesuffix("```").strip()
    try:
        result = OptimizedResumeOutput.model_validate_json(response).model_dump()

        # Ensure the expected structure exists
        if not isinstance(result.get("personal"), dict):
            result["personal"] = {
                "full_name": "",
                "job_title": "",
                "email": "",
                "phone": "",
                "location": "",
                "linkedin": "",
                "github": "",
            }

        # These fields MUST always be arrays
        array_fields = [
            "experience",
            "education",
            "skills",
            "projects",
            "certifications",
        ]

        for field in array_fields:
            if not isinstance(result.get(field), list):
                result[field] = []

        # Ensure summary is always a string
        if not isinstance(result.get("summary"), str):
            result["summary"] = ""

        return result

    except json.JSONDecodeError:
        raise RuntimeError("Ollama returned invalid JSON.")
