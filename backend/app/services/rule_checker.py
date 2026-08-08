from typing import Dict, List


REQUIRED_FIELDS = {
    "name": "Full name is missing.",
    "email": "Email address is missing.",
    "phone": "Phone number is missing.",
}

RECOMMENDED_SECTIONS = {
    "summary": "Professional summary is missing.",
    "skills": "Skills section is missing.",
    "experience": "Work experience is missing.",
    "education": "Education section is missing.",
    "projects": "Projects section is missing.",
}


def validate_resume(parsed_data: Dict) -> Dict:
    resume = parsed_data

    errors: List[str] = []
    warnings: List[str] = []

    # ---------- Required Contact Information ----------
    for field, message in REQUIRED_FIELDS.items():
        value = resume.get(field)

        if value is None:
            errors.append(message)
            continue

        if isinstance(value, str) and not value.strip():
            errors.append(message)

    # ---------- Recommended Sections ----------
    for section, message in RECOMMENDED_SECTIONS.items():
        value = resume.get(section)

        if value is None:
            warnings.append(message)
            continue

        if isinstance(value, str) and not value.strip():
            warnings.append(message)

        elif isinstance(value, list) and len(value) == 0:
            warnings.append(message)

    return {
        "valid": len(errors) == 0,
        "errors": errors,
        "warnings": warnings,
    }