# app/routers/recruiter_candidates.py
from fastapi import APIRouter, Depends, HTTPException, Query, status
from sqlalchemy import or_, func
from sqlalchemy.orm import Session, joinedload

from app.database.dependencies import get_db
from app.auth.security import require_recruiter
from app.models.users import User
from app.models.jobs import Job
from app.models.applications import Application

router = APIRouter(prefix="/recruiter/candidates", tags=["Recruiter Candidates"])


@router.get("")
def list_candidates(
    page: int = Query(1, ge=1),
    page_size: int = Query(20, ge=1, le=100),
    search: str | None = Query(None),
    job_id: int | None = Query(None),
    min_score: int | None = Query(None, ge=0, le=100),
    db: Session = Depends(get_db),
    current_user: User = Depends(require_recruiter),
):
    query = (
        db.query(
            User.id,
            User.full_name,
            User.email,
            func.count(Application.id).label("applications_count"),
            func.max(Application.ai_score).label("best_score"),
            func.round(func.avg(Application.ai_score)).label("avg_score"),
            func.max(Application.applied_at).label("last_applied_at"),
        )
        .join(Application, Application.candidate_id == User.id)
        .join(Job, Job.id == Application.job_id)
        .filter(Job.recruiter_id == current_user.id)   # never skip this
        .group_by(User.id)
    )

    if search and search.strip():
        term = f"%{search.strip()}%"
        query = query.filter(or_(User.full_name.ilike(term), User.email.ilike(term)))

    if job_id:
        query = query.filter(Application.job_id == job_id)

    if min_score is not None:
        query = query.having(func.max(Application.ai_score) >= min_score)

    total = db.query(func.count()).select_from(query.subquery()).scalar()

    rows = (
        query.order_by(func.max(Application.applied_at).desc())
        .offset((page - 1) * page_size)
        .limit(page_size)
        .all()
    )

    return {
        "items": [
            {
                "id": r.id,
                "name": r.full_name or r.email,
                "email": r.email,
                "applications_count": r.applications_count,
                "best_score": r.best_score,
                "avg_score": r.avg_score,
                "last_applied_at": r.last_applied_at,
            }
            for r in rows
        ],
        "page": page,
        "page_size": page_size,
        "total": total,
        "total_pages": (total + page_size - 1) // page_size if total else 0,
    }


@router.get("/{candidate_id}")
def get_candidate(
    candidate_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(require_recruiter),
):
    applications = (
        db.query(Application)
        .join(Job, Job.id == Application.job_id)
        .options(joinedload(Application.job))
        .filter(
            Application.candidate_id == candidate_id,
            Job.recruiter_id == current_user.id,
        )
        .order_by(Application.applied_at.desc())
        .all()
    )

    # 404 if this person never applied to one of THIS recruiter's jobs
    if not applications:
        raise HTTPException(status.HTTP_404_NOT_FOUND, "Candidate not found")

    candidate = db.get(User, candidate_id)

    return {
        "candidate": {
            "id": candidate.id,
            "name": candidate.full_name or candidate.email,
            "email": candidate.email,
        },
        "applications": [
            {
                "id": a.id,
                "job_id": a.job_id,
                "job_title": a.job.title,
                "status": a.status,
                "ai_score": a.ai_score,
                "ai_recommendation": a.ai_recommendation,
                "applied_at": a.applied_at,
            }
            for a in applications
        ],
    }