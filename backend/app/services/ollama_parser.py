from app.services.ollama_service import generate
from app.schemas.llm import ResumeParseOutput
def ollama_parse(text:str):

    prompt = f"""
    You are an expert ATS resume parser.

Extract information from the resume.

Rules:
- Return ONLY valid JSON.
- Do not include markdown.
- Do not wrap the response in ```json.
- If a field is missing, return an empty string or an empty array.
- Do not invent information.

    Schema:
    {{
        "name": "",
        "summary": "",
        "skills": [],
        "experience": [],
        "education": [],
        "projects": [],
        "certifications": [],
        "languages": []
    }}
    Resume:
{text}
"""

    response = generate(prompt)
    return ResumeParseOutput.model_validate_json(response).model_dump()
