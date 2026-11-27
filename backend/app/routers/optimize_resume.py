from fastapi import APIRouter, Depends, HTTPException
from app.services.resume_optimizer import optimize_resume_ai
from sqlalchemy.orm import Session
from app.models.resume import Resume
from app.database.dependencies import get_db
from app.services.pdf_service import generate_pdf
from app.services.ollama_ats import analyze_resume_ats
from app.auth.security import get_current_user

router=APIRouter(
    prefix="/resume",
    tags=["Resume"]
)
@router.post("/{resume_id}/optimize")
def optimize_resume(resume_id:int,

                    db:Session=Depends(get_db),
                     template:str="ats",
                    current_user=Depends(get_current_user),
                    ):
    resume=db.query(Resume).filter(
        Resume.id==resume_id,
        Resume.user_id == current_user.id,

    ).first()
    if not resume:
        raise HTTPException(status_code=404,detail="Resume not found")
    parsed_data = resume.parsed_data
    analysis = resume.analysis_result
    job_description = resume.job_description
    optimized = optimize_resume_ai(
        parsed_data=parsed_data,
        analysis=analysis
    )

    optimized_analysis = analyze_resume_ats(optimized,job_description)


    pdf_path = generate_pdf(
        template_name=f"{template}.html",
        profile=optimized,
        resume_id=resume.id
    )
    resume.optimized_resume = optimized
    resume.optimized_analysis_result=optimized_analysis
    resume.generated_pdf=pdf_path
    db.commit()
    db.refresh(resume)
    return {
        "message": "Resume optimized successfully.",
        "resume_id": resume.id,
        "before":resume.analysis_result,
        "after":resume.optimized_analysis_result,
        "parsed_data": resume.parsed_data,
        "optimized_resume": resume.optimized_resume,
        "pdf":pdf_path
    }
@router.get("/{resume_id}/optimize")
def get_optimize_resume(
        resume_id:int,
        db:Session=Depends(get_db),
        current_user=Depends(get_current_user),
):
    resume=db.query(Resume).filter(
        Resume.id==resume_id,
        Resume.user_id == current_user.id,
    ).first()
    if not resume:
        raise HTTPException(status_code=404,detail="Resume not found")
    return {
        "message": "Resume optimized successfully.",
        "resume_id": resume.id,
        "parsed_data": resume.parsed_data,
        "before": resume.analysis_result,
        "after": resume.optimized_analysis_result,
        "optimized_resume": resume.optimized_resume,
        "pdf": resume.generated_pdf

    }
