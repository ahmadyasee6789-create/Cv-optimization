from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database.dependencies import get_db
from app.models.resume import Resume
from app.services.cover_letter_service import generate_cover_letter_ai

router = APIRouter(
    prefix="/resume",
    tags=["Cover Letter"],
)


@router.post("/{resume_id}/cover-letter")
def generate_cover_letter(
    resume_id: int,
    tone: str = "professional",
    length: str = "standard",
    company_name: str | None = None,
    job_title: str | None = None,
    additional_message: str | None = None,
    db: Session = Depends(get_db),
):
    resume = (
        db.query(Resume)
        .filter(Resume.id == resume_id)
        .first()
    )

    if not resume:
        raise HTTPException(
            status_code=404,
            detail="Resume not found",
        )

    if not resume.job_description:
        raise HTTPException(
            status_code=400,
            detail="Job description is required",
        )

    resume_data = (
        resume.optimized_resume
        or resume.parsed_data
    )

    if not resume_data:
        raise HTTPException(
            status_code=400,
            detail="Resume data is not available",
        )

    cover_letter = generate_cover_letter_ai(
        resume_data=resume_data,
        job_description=resume.job_description,
        tone=tone,
        length=length,
        company_name=company_name,
        job_title=job_title,
        additional_message=additional_message,
    )

    return {
        "resume_id": resume_id,
        "cover_letter": cover_letter,
    }