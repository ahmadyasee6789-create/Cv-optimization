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


UPLOAD_DIR = "uploads/resumes"
ALLOWED_EXTENSIONS = {".pdf", ".docx"}
MAX_FILE_SIZE_MB = 5

os.makedirs(UPLOAD_DIR, exist_ok=True)

@router.post(
    "/{job_id}/apply",
    response_model=ApplicationResponse,
    status_code=status.HTTP_201_CREATED,
)
async def apply_to_job(
        job_id: int,
background_tasks: BackgroundTasks,
        cover_letter: str | None = Form(default=None),
        use_optimized_cv: bool = Form(default=False),
        resume: UploadFile | None = File(default=None),
        db: Session = Depends(get_db),
        current_user: User = Depends(get_current_user),
):
    # -- Only candidates can apply --
    if getattr(current_user, "account_type", None) == "recruiter":
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Recruiters cannot apply to jobs.",
        )

    # -- Job must exist and be open --
    job = db.query(Job).filter(Job.id == job_id).first()
    if not job:
        raise HTTPException(status_code=404, detail="Job not found.")
    if job.status != "open":
        raise HTTPException(status_code=400, detail="This job is no longer accepting applications.")

    # -- Resolve resume: either a freshly uploaded file, or fall back to
    #    the candidate's stored resume on their profile --
    resume_url: str | None = None
    resume_filename: str | None = None

    if resume is not None:
        ext = os.path.splitext(resume.filename or "")[1].lower()
        if ext not in ALLOWED_EXTENSIONS:
            raise HTTPException(
                status_code=400,
                detail="Resume must be a PDF, DOC, or DOCX file.",
            )

        contents = await resume.read()
        if len(contents) > MAX_FILE_SIZE_MB * 1024 * 1024:
            raise HTTPException(
                status_code=400,
                detail=f"Resume must be smaller than {MAX_FILE_SIZE_MB}MB.",
            )

        stored_name = f"{uuid.uuid4().hex}{ext}"
        stored_path = os.path.join(UPLOAD_DIR, stored_name)
        with open(stored_path, "wb") as f:
            f.write(contents)

        resume_url = stored_path
        resume_filename = resume.filename
    if not resume_url:
        raise HTTPException(
            status_code=400,
            detail="No resume provided and no resume on file.",
        )

    # -- Create application --
    application = Application(
        job_id=job_id,
        candidate_id=current_user.id,
        resume_url=resume_url,
        resume_filename=resume_filename,
        cover_letter=cover_letter,
        used_optimized_cv=use_optimized_cv,
        status="applied",
    )

    db.add(application)
    try:
        db.flush()
        event = ApplicationEvent(
            application_id=application.id,
            performed_by=None,
            event_type="application_submitted",
            from_status=None,
            to_status="applied",
        )
        db.add(event)
        db.commit()
    except IntegrityError:
        db.rollback()
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="You've already applied to this job.",
        )

    db.refresh(application)
    background_tasks.add_task(
        run_ai_screening,
        application.id,
    )
    return application
