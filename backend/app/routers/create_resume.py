from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database.dependencies import get_db
from app.models.resume import Resume
from app.schemas.resume import ResumeCreate


router = APIRouter(
    prefix="/resume",
    tags=["Resume"]
)


@router.post("/create")
def create_resume(
    data: ResumeCreate,
    db: Session = Depends(get_db)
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
    )

    db.add(resume)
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
        db:Session=Depends(get_db)
):
    resume=db.query(Resume).filter(
        Resume.id==resume_id
    ).first()
    if not resume:
        raise HTTPException(status_code=404,detail="Resume not Found")
    return {
           "id": resume.id,
        "source": resume.source,
        "parsed_data": resume.parsed_data,
        "analysis_result": resume.analysis_result,
        "optimized_resume": resume.optimized_resume,
        "optimized_analysis_result": resume.optimized_analysis_result,
        "generated_pdf": resume.generated_pdf,
        "job_description": resume.job_description,
    }