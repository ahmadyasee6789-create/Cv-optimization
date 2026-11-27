from fastapi import APIRouter, HTTPException, Depends
from sqlalchemy.orm import Session
from app.database.dependencies import get_db
from app.models.resume import Resume
from app.services.text_extraction import extract_text
from app.services.resume_parser import parse_resume
from app.services.ollama_parser import ollama_parse
from app.services.rule_checker import validate_resume
from app.services.ollama_ats import analyze_resume_ats
from app.auth.security import get_current_user
from app.database.redis import redis_client
from pydantic import BaseModel
router=APIRouter(
    prefix="/resume",
    tags=["Resume"]
)
class AnalyzeRequest(BaseModel):
    job_description: str | None = None
@router.post("/{resume_id}/analyze")
def analyze_resume(resume_id:int,
                   request:AnalyzeRequest,
                   db:Session=Depends(get_db),
                   current_user=Depends(get_current_user)):
    resume=db.query(Resume).filter(
        Resume.id==resume_id,
        Resume.user_id == current_user.id,

    ).first()
    if not resume:
        raise HTTPException(status_code=404,detail="Resume not found")

    #extract text
    text=extract_text(resume.file_path)


    # Keep the deterministic contact extraction while taking structured
    # sections from the LLM. Regex values only fill fields the LLM omitted.
    contact_data = parse_resume(text)
    llm_data = ollama_parse(text)
    parsed_data = dict(llm_data)
    for field in ("name", "email", "phone", "linkedin", "github"):
        if not parsed_data.get(field):
            parsed_data[field] = contact_data.get(field)


    validate_data= validate_resume(parsed_data)
    if not validate_data["valid"]:
        return {
            "validation":validate_data
        }
    job_description = request.job_description.strip()if request.job_description else None
    try:
        analysis=analyze_resume_ats(parsed_data, job_description)
    except Exception:
        analysis={
            "status": "failed",
            "message": "ATS analysis unavailable."
        }
    try:
        resume.job_description=job_description
        resume.extracted_text = text
        resume.parsed_data = parsed_data
        resume.analysis_result = analysis

        db.commit()
        db.refresh(resume)
        redis_client.delete(f"resume:analysis:{resume.id}")
    except Exception as e:
         db.rollback()
         raise e
    return {
        "message": "Resume analyzed successfully.",
        "resume_id":resume.id,
        "parsed_data": resume.parsed_data,
        "validate_data":validate_data,
        "analysis":analysis
    }
@router.get("/{resume_id}/analysis")
def get_analysis(
    resume_id: int,
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user),
):
    resume = db.query(Resume).filter(
        Resume.id == resume_id,
        Resume.user_id == current_user.id,
    ).first()

    if not resume:
        raise HTTPException(
            status_code=404,
            detail="Resume not found"
        )

    return {
        "resume_id": resume.id,
        "analysis": resume.analysis_result,
        "parsed_data": resume.parsed_data,

    }


