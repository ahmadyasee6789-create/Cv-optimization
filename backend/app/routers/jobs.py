from fastapi import APIRouter, Depends, HTTPException, status,Form,File,UploadFile, BackgroundTasks
from sqlalchemy.orm import Session
from sqlalchemy.exc import IntegrityError
from app.auth.security import get_current_user, get_optional_current_user
from app.database.dependencies import get_db
from app.models.jobs import Job
from app.models.users import User
from app.schemas.job import JobCreate, JobResponse,JobUpdate,JobStatusUpdate,ApplicationResponse
from app.models.applications import Application
from app.models.application_event import ApplicationEvent
from app.services.screening_service import run_ai_screening
import os
import uuid
router = APIRouter(prefix="/jobs", tags=["jobs"])


@router.post("/", response_model=JobResponse, status_code=status.HTTP_201_CREATED)
def create_job(
    data: JobCreate,
    db: Session = Depends(get_db),
    user:User=Depends(get_current_user)

):
    if user.account_type != "recruiter":
        raise HTTPException(status_code=403, detail="Recruiter access required")
    job = Job(**data.model_dump(), recruiter_id=user.id)
    db.add(job)
    db.commit()
    db.refresh(job)
    return job


@router.get("/", response_model=list[JobResponse])
def list_jobs(db: Session = Depends(get_db)):
    return db.query(Job).filter(Job.status == "open").all()


@router.get("/mine", response_model=list[JobResponse])
def my_jobs(
    db: Session = Depends(get_db),
user:User=Depends(get_current_user)
):
    return db.query(Job).filter(Job.recruiter_id == user.id).all()


@router.get("/{job_id}", response_model=JobResponse)
def get_job(job_id: int,
            db: Session = Depends(get_db),
            current_user: User | None = Depends(get_optional_current_user)):
    job = db.query(Job).filter(Job.id == job_id).first()
    if job and job.status != "open" and (current_user is None or job.recruiter_id != current_user.id):
        job = None
    if not job:
        raise HTTPException(status_code=404, detail="Job not found")
    return job


@router.patch("/{job_id}/close", response_model=JobResponse)
def close_job(
    job_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),

):
    job = db.query(Job).filter(Job.id == job_id, Job.recruiter_id == current_user.id).first()
    if not job:
        raise HTTPException(status_code=404, detail="Job not found")

    job.status = "closed"
    db.commit()
    db.refresh(job)
    return job
@router.put("/{job_id}")
def update_job(
    job_id: int,
    payload: JobUpdate,
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user),
):
    job = (
        db.query(Job)
        .filter(
            Job.id == job_id,
            Job.recruiter_id == current_user.id
        )
        .first()
    )

    if not job:
        raise HTTPException(
            status_code=404,
            detail="Job not found"
        )

    for field, value in payload.dict(exclude_unset=True).items():
        setattr(job, field, value)

    db.commit()
    db.refresh(job)

    return job

@router.delete("/{job_id}")
def delete_job(
    job_id: int,
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user),
):
    job = db.query(Job).filter(Job.id == job_id).first()
    if not job:
        raise HTTPException(status_code=404, detail="Job not found")
    if job.recruiter_id != current_user.id:
        raise HTTPException(status_code=403, detail="Not authorized")

    db.delete(job)
    db.commit()
    return {"detail": "Job deleted"}


@router.patch("/{job_id}/status")
def update_job_status(
    job_id: int,
    payload: JobStatusUpdate,
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user),
):
    job = db.query(Job).filter(Job.id == job_id).first()
    if not job:
        raise HTTPException(status_code=404, detail="Job not found")
    if job.recruiter_id != current_user.id:
        raise HTTPException(status_code=403, detail="Not authorized")

    job.status = payload.status  # "open" | "closed"
    db.commit()
    db.refresh(job)
    return job

