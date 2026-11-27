from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from  typing import Literal
from app.database.dependencies import get_db
from app.models.resume import Resume
from app.services.cover_letter_service import generate_cover_letter_ai
from app.auth.security import get_current_user

router = APIRouter(
    prefix="/resume",
    tags=["Cover Letter"],
)


@router.post("/{resume_id}/cover-letter")
def generate_cover_letter(
    resume_id: int,
    tone: Literal["professional", "confident", "friendly"] = "professional",
    length: Literal["short", "standard", "detailed"] = "standard",
    company_name: str | None = None,
    job_title: str | None = None,
    job_description: str | None = None,
    additional_message: str | None = None,
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user),
):
    resume = (
        db.query(Resume)
        .filter(Resume.id == resume_id, Resume.user_id == current_user.id)
        .first()
    )

    if not resume:
        raise HTTPException(
            status_code=404,
            detail="Resume not found",
        )

    final_job_description = (
        job_description.strip()
        if job_description
        else resume.job_description
    )

    if not final_job_description:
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
    try:
       cover_letter = generate_cover_letter_ai(
        resume_data=resume_data,
        job_description=resume.job_description,
        tone=tone,
        length=length,
        company_name=company_name,
        job_title=job_title,
        additional_message=additional_message,
    )
    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail="Failed to generate cover-letter"
        )

    return {
        "resume_id": resume_id,
        "cover_letter": cover_letter,
    }

