from app.services.ollama_service import generate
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
   - name
   - email
   - phone
   - address
   - linkedin
   - github
5. If a field is empty, keep it as an empty string "".
6. Never use None, True, or False.
7. Return ONLY a valid JSON object.
8. Do not include markdown, explanations, or code fences.
Return ONLY valid JSON using this schema:


{{
  "name": "",
    "email": "",
  "phone": "",
  "address": "",
  "linkedin": "",
  "github": "",
  "summary": "",
  "skills": [],
  "experience": [],
  "education": [],
  "projects": [],
  "certifications": [],
  "languages": []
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
    print("========== OLLAMA RESPONSE ==========")
    print(repr(response))
    print("=====================================")
    try:
        return json.loads(response)
    except json.JSONDecodeError:
        raise RuntimeError("Ollama returned invalid JSON.")
