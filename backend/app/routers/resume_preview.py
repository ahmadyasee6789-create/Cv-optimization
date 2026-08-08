from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.services.pdf_service import render_resume
from app.database.dependencies import get_db
from app.models import Resume
from fastapi.responses import HTMLResponse
router=APIRouter(
    prefix="/resume",
    tags=["Resume"]
)
@router.get("/{resume_id}/preview")
def preview_resume(
        resume_id:int,
        template:str="ats",
        db:Session=Depends(get_db)
):
    resume=db.query(Resume).filter(
        Resume.id==resume_id
    ).first()
    if not resume:
        raise HTTPException(status_code=404,detail="resume not found")
    if not resume.optimized_resume:
        raise HTTPException(status_code=400, detail="Resume not optimized yet")

    html = render_resume(
        template_name=f"{template}.html",
        profile=resume.optimized_resume
    )
    return HTMLResponse(content=html)