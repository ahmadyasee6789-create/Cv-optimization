from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.services.pdf_service import render_resume
from app.database.dependencies import get_db
from app.models import Resume
from fastapi.responses import HTMLResponse
from app.auth.security import get_current_user
router=APIRouter(
    prefix="/resume",
    tags=["Resume"]
)
def get_resume_content(resume):
    if resume.optimized_resume:
        return resume.optimized_resume

    if resume.parsed_data:
        return resume.parsed_data

    raise HTTPException(
        status_code=400,
        detail="No resume data available"
    )
@router.get("/{resume_id}/preview")
def preview_resume(
        resume_id:int,
        template:str="ats",
        db:Session=Depends(get_db),
        current_user=Depends(get_current_user),
):
    resume=db.query(Resume).filter(
        Resume.id==resume_id,
        Resume.user_id == current_user.id,
    ).first()
    if not resume:
        raise HTTPException(status_code=404,detail="resume not found")
    profile = get_resume_content(resume)

    html = render_resume(
        template_name=f"{template}.html",
        profile=profile
    )
    return HTMLResponse(content=html)
@router.post("/preview")
def preview_resume_from_data(data: dict, current_user=Depends(get_current_user)):
    template = data.get("template", "ats")
    profile = data.get("profile")

    if not profile:
        raise HTTPException(
            status_code=400,
            detail="Resume profile is required"
        )

    allowed_templates = {
        "ats",
        "traditional",
        "professional",
        "modern"
    }

    if template not in allowed_templates:
        raise HTTPException(
            status_code=400,
            detail="Invalid template"
        )

    html = render_resume(
        template_name=f"{template}.html",
        profile=profile
    )

    return {
        "html": html
    }
