import os

from fastapi import APIRouter, Depends, HTTPException, status, UploadFile, File, Form
from sqlalchemy.orm import Session
from sqlalchemy.exc import IntegrityError
from app.models.applications import Application
from app.models.application_event import ApplicationEvent
from app.schemas.job import ApplicationResponse
from app.database.dependencies import get_db
from app.models.jobs import Job
from app.models.resume import Resume
from app.models.users import User
from app.auth.security import get_current_user
from app.database.redis import redis_client
import uuid
ALLOWED_EXTENSIONS = {".pdf", ".doc", ".docx"}
MAX_FILE_SIZE_MB = 5
UPLOAD_DIR = "uploads/resumes"

os.makedirs(UPLOAD_DIR, exist_ok=True)
router = APIRouter(prefix="/jobs", tags=["jobs"])
@router.post(
    "/{job_id}/apply",
    response_model=ApplicationResponse,
    status_code=status.HTTP_201_CREATED,
)
async def apply_to_job(
        job_id: int,

        cover_letter: str | None = Form(default=None),
        use_optimized_cv: bool = Form(default=False),
        resume_id: int | None = Form(default=None),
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
    else:
        stored_resume = db.query(Resume).filter(
            Resume.id == resume_id,
            Resume.user_id == current_user.id,
        ).first() if resume_id is not None else None
        if stored_resume:
            resume_url = stored_resume.file_path
            resume_filename = stored_resume.original_name or stored_resume.filename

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
        ai_screening_status="queued",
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
    redis_client.lpush(
    "screening_jobs",
    str(application.id)
)
    return application
