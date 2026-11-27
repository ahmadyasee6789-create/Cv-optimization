from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.services.pdf_service import generate_pdf
from app.database.dependencies import get_db
from app.models.resume import Resume
from app.schemas.resume import ResumeCreate
from app.auth.security import get_current_user
from app.models.users import User
import os

router = APIRouter(
    prefix="/resume",
    tags=["Resume"]
)


@router.post("/create")
def create_resume(
    data: ResumeCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):

    resume_data = {
        "personal": data.personal.model_dump(),
        "summary": data.summary,
        "experience": data.experience,
        "education": data.education,
        "skills": data.skills,
        "projects": data.projects,
        "certifications": data.certifications,
    }

    resume = Resume(
        source="scratch",
        parsed_data=resume_data,
        template=data.template,
        user_id=current_user.id,
    )

    db.add(resume)
    db.commit()
    db.refresh(resume)

    pdf_path = generate_pdf(
        template_name=f"{resume.template}.html",
        profile=resume_data,
        resume_id=resume.id,
    )
    print("TEMPLATE:", resume.template)
    print("PDF PATH:", pdf_path)
    print("PDF EXISTS:", os.path.exists(pdf_path))

    resume.generated_pdf = pdf_path

    db.commit()
    db.refresh(resume)

    return {
        "id": resume.id,
        "source": resume.source,
        "message": "Resume created successfully",
    }


@router.get("/{resume_id}")
def get_resume(
        resume_id:int,
        db:Session=Depends(get_db),
        current_user: User = Depends(get_current_user),
):
    resume=db.query(Resume).filter(
        Resume.id==resume_id,
        Resume.user_id == current_user.id,
    ).first()
    if not resume:
        raise HTTPException(status_code=404,detail="Resume not Found")
    return {
        "id": resume.id,
        "source": resume.source,
        "parsed_data": resume.parsed_data,
        "template":resume.template,
        "analysis_result": resume.analysis_result,
        "optimized_resume": resume.optimized_resume,
        "optimized_analysis_result": resume.optimized_analysis_result,
        "generated_pdf": resume.generated_pdf,
        "job_description": resume.job_description,
    }
