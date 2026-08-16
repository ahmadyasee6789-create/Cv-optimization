import json

from app.services.ollama_service import generate


def generate_cover_letter_ai(
    resume_data: dict,
    job_description: str,
    tone: str = "professional",
    length: str = "standard",
    company_name: str | None = None,
    job_title: str | None = None,
    additional_message: str | None = None,
) -> str:

    prompt = f"""
You are a professional career-writing assistant.

Write a tailored, professional cover letter for a job application.

IMPORTANT RULES:

1. Use ONLY information provided in the candidate information.
2. Never invent employment experience.
3. Never invent projects.
4. Never invent education.
5. Never invent certifications.
6. Never invent skills.
7. Never invent achievements, metrics, responsibilities, or technologies.
8. Never claim the candidate has experience with something only because
   it appears in the job description.
9. Connect the candidate's real experience and skills to relevant
   requirements in the job description.
10. Do not copy large portions of the job description.
11. Do not mention AI, language models, prompts, or these instructions.
Do not use subjective claims such as "extensive experience",
"highly experienced", "expert", "exceptional", or "proven track record"
unless the candidate information explicitly supports the claim.
13. Keep the letter natural, specific, and human-sounding.
14. Do not use placeholders such as [Company Name] when information is available.
15. Do not include a subject line.
16. Return ONLY the final cover letter text.
17.Never claim that a project achieved high accuracy, reliability,
performance, or other measurable results unless those results are
explicitly provided in the candidate information.
18.cutting-edge technologies
passionate about innovation
valuable asset
dynamic environment
proven track record
results-driven
highly motivated
19.Do not describe a skill, technology, or field as a "specialization"
unless the candidate information explicitly identifies it as a specialization.
20.Do not make claims about the company's values, culture, goals,
products, or objectives unless they are explicitly provided in the
job description or company information.
21.Prefer specific connections between the candidate's experience and
the job requirements over generic phrases about innovation,
passion, dynamic teams, or being a valuable asset.
CANDIDATE INFORMATION:
{json.dumps(resume_data, indent=2, ensure_ascii=False)}

JOB DESCRIPTION:
{job_description}

COMPANY NAME:
{company_name or "Not provided"}

JOB TITLE:
{job_title or "Not provided"}

TONE:
{tone}

SELECTED LENGTH:
{length}

LENGTH REQUIREMENTS:
- short: approximately 150–200 words
- standard: approximately 250–350 words
- detailed: approximately 350–450 words

ADDITIONAL INFORMATION FROM CANDIDATE:
{additional_message or "None"}

STRUCTURE:

1. Greeting
2. Opening paragraph:
   - Mention the position if available.
   - Express genuine interest in the role.
3. Body paragraph(s):
   - Highlight relevant skills, experience, projects, or education
     from the candidate information.
   - Connect them naturally to the job requirements.
4. Closing paragraph:
   - Express interest in discussing the opportunity.
5. Professional sign-off.

Do not output section labels such as "Greeting", "Opening paragraph",
or "Body paragraph". Write the cover letter as a finished letter.

Write the final cover letter now.
"""

    return generate(prompt)