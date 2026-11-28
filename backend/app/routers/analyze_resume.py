from fastapi import APIRouter, HTTPException, Depends
from sqlalchemy.orm import Session
from app.database.dependencies import get_db
from app.models.resume import Resume
from app.auth.security import get_current_user
from app.database.redis import redis_client
from app.services.redis_locks import acquire_lock, release_lock
import json
from pydantic import BaseModel
router=APIRouter(
    prefix="/resume",
    tags=["Resume"]
)
class AnalyzeRequest(BaseModel):
    job_description: str | None = None
@router.post("/{resume_id}/analyze")
def analyze_resume(
    resume_id: int,
    request: AnalyzeRequest,
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user),
):
    resume = db.query(Resume).filter(
        Resume.id == resume_id, Resume.user_id == current_user.id
    ).first()
    if not resume:
        raise HTTPException(status_code=404, detail="Resume not found")
    if not resume.file_path:
        raise HTTPException(status_code=400, detail="Resume file path is missing.")

    lock_key = f"analysis:processing:{resume_id}"
    token = acquire_lock(lock_key)
    if token is None:
        raise HTTPException(status_code=409, detail="Analysis already in progress.")
    try:
        resume.job_description = request.job_description.strip() if request.job_description else None
        db.commit()
        redis_client.lpush("cv_jobs", f"{resume_id}:{token}")
        return {"message": "Resume analysis has been queued.", "resume_id": resume_id, "status": "queued"}
    except Exception:
        db.rollback()
        release_lock(lock_key, token)
        raise
@router.get("/{resume_id}/analysis")
def get_analysis(
    resume_id: int,
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user),
):
    cached_data = redis_client.get(cache_key)
    if cached_data:
        return json.loads(cached_data)
    resume = db.query(Resume).filter(
        Resume.id == resume_id,
        Resume.user_id == current_user.id,
    ).first()

    if not resume:
        raise HTTPException(
            status_code=404,
            detail="Resume not found"
        )

    response = {
        "resume_id": resume.id,
        "analysis": resume.analysis_result,
        "parsed_data": resume.parsed_data,

    }
    redis_client.set(cache_key, json.dumps(response), ex=60)
    return response


