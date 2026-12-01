# app/routers/recruiter_dashboard.py
from fastapi import APIRouter, Depends,Query
from sqlalchemy import func
from sqlalchemy.orm import  Session, contains_eager

from app.database.dependencies import get_db
from app.auth.security import require_recruiter   # use wherever your shared one lives
from app.models.users import User
from app.models.jobs import Job
from app.models.applications import Application

router = APIRouter(prefix="/recruiter/dashboard", tags=["Recruiter Dashboard"])


@router.get("/summary")
def get_summary(
    db: Session = Depends(get_db),
    current_user: User = Depends(require_recruiter),
):
    jobs_q = db.query(Job).filter(Job.recruiter_id == current_user.id)

    total_jobs = jobs_q.count()
    open_jobs = jobs_q.filter(Job.status == "open").count()

    apps_q = (
        db.query(Application)
        .join(Job, Job.id == Application.job_id)
        .filter(Job.recruiter_id == current_user.id)
    )

    total_applications = apps_q.count()
    avg_score = apps_q.with_entities(func.avg(Application.ai_score)).scalar()

    by_status = dict(
        apps_q.with_entities(Application.status, func.count(Application.id))
        .group_by(Application.status)
        .all()
    )
    closed_jobs = jobs_q.filter(Job.status == "closed").count()

    recent_jobs = (
    db.query(
        Job.id,
        Job.title,
        Job.status,
        func.count(Application.id).label("applicant_count"),
    )
    .outerjoin(Application, Application.job_id == Job.id)
    .filter(Job.recruiter_id == current_user.id)
    .group_by(Job.id)
    .order_by(Job.created_at.desc())
    .limit(5)
    .all()
)

    return {
        "total_jobs": total_jobs,
        "open_jobs": open_jobs,
        "total_applications": total_applications,
        "avg_ai_score": round(avg_score) if avg_score is not None else None,
        "applications_by_status": by_status,
        "closed_jobs": closed_jobs,
        "recent_jobs": [
    {
        "id": j.id,
        "title": j.title,
        "status": j.status,
        "applicant_count": j.applicant_count,
    }
    for j in recent_jobs
],
    }
@router.get("/recent")
def get_recent(
    limit: int = Query(5, ge=1, le=20),
    db: Session = Depends(get_db),
    current_user: User = Depends(require_recruiter),
):
    rows = (
        db.query(Application)
        .join(Application.job)
        .join(Application.candidate)
        .options(contains_eager(Application.job), contains_eager(Application.candidate))
        .filter(Job.recruiter_id == current_user.id)
        .order_by(Application.applied_at.desc())
        .limit(limit)
        .all()
    )
    return [
        {
            "id": a.id,
            "candidate_name": a.candidate.full_name or a.candidate.email,
            "candidate_email": a.candidate.email,
            "job_title": a.job.title,
            "status": a.status,
            "ai_score": a.ai_score,
            "applied_at": a.applied_at,
        }
        for a in rows
    ]