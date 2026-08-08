import phonenumbers
from fastapi import HTTPException
from phonenumbers import PhoneNumberFormat,NumberParseException
import re
def parse_resume(text: str):
    result = {
        "name": None,
        "email": None,
        "phone": None,
        "linkedin": None,
        "github": None,
        "summary": "",
        "skills": [],
        "experience": [],
        "education": [],
        "projects": [],
        "certifications": [],
        "languages": []
    }

    email_match = re.search(r'\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Z|a-z]{2,}\b', text)
    if email_match:
        result["email"] = email_match.group(0)

    # Phone (various formats)
    phone_match = re.search(
        r"\+?\d[\d\s().-]{7,20}\d",
        text
    )
    if phone_match:
        phone = phone_match.group(0)

        try:
            # Use "PK" as the default region while developing.
            # Later, make this configurable based on the user.
            parsed = phonenumbers.parse(phone, "PK")

            if phonenumbers.is_valid_number(parsed):
                result["phone"] = phonenumbers.format_number(
                    parsed,
                    PhoneNumberFormat.E164
                )
            else:
                # Keep the original if parsing succeeded but validation failed.
                result["phone"] = phone

        except NumberParseException:
            # If parsing fails completely, keep the original text.
            result["phone"] = phone
    else:
        result["phone"] = None



    linkedin_match = re.search(
        r"(https?://)?(www\.)?linkedin\.com/(in|pub|profile)/[A-Za-z0-9_-]+/?",
        text,
        re.IGNORECASE
    )
    if linkedin_match:
        result["linkedin"]=linkedin_match.group(0)
    github_match = re.search(
        r"(https?://)?(www\.)?github\.com/[A-Za-z0-9_.-]+/?",
        text,
        re.IGNORECASE
    )
    if github_match:
        result["github"]=github_match.group(0)
    return result
