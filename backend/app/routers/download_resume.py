from fastapi import APIRouter, Depends, HTTPException
from fastapi.responses import FileResponse
from sqlalchemy.orm import Session
import os

from app.database.dependencies import get_db
from app.models.resume import Resume

router = APIRouter(
    prefix="/resume",
    tags=["Resume"]
)

@router.get("/{resume_id}/download")
def download_resume(
    resume_id: int,
    db: Session = Depends(get_db) 
):
    resume = db.query(Resume).filter(
        Resume.id == resume_id
    ).first()

    if not resume:
        raise HTTPException(status_code=404, detail="Resume not found")

    if not resume.generated_pdf:
        raise HTTPException(status_code=404, detail="PDF not generated")

    if not os.path.exists(resume.generated_pdf):
        raise HTTPException(status_code=404, detail="PDF file not found")

    return FileResponse(
        path=resume.generated_pdf,
        media_type="application/pdf",
        filename=f"resume_{resume.id}.pdf"
    )