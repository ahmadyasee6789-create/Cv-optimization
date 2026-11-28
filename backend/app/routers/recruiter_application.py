from fastapi import APIRouter, Depends, HTTPException, Query, status
from sqlalchemy.orm import Session, joinedload,selectinload
from sqlalchemy import or_, func

from app.database.dependencies import get_db
from app.auth.security import require_recruiter

from app.models.users import User
from app.models.applications import Application
from app.models.application_event import ApplicationEvent
from app.schemas.application import ApplicationStatusUpdate

router = APIRouter(
    prefix="/recruiter/applications",
    tags=["Recruiter Applications"],
)


def _application_response(application: Application) -> dict:
    """Serialize recruiter-visible application data without private user fields."""
    result = {column.name: getattr(application, column.name) for column in Application.__table__.columns}
    result["candidate"] = {
        "id": application.candidate.id,
        "full_name": application.candidate.full_name,
        "email": application.candidate.email,
    }
    result["job"] = {
        column.name: getattr(application.job, column.name)
        for column in application.job.__table__.columns
    }
    result["events"] = [
        {column.name: getattr(event, column.name) for column in ApplicationEvent.__table__.columns}
        for event in application.events
    ]
    result["interviews"] = [
        {column.name: getattr(interview, column.name) for column in interview.__table__.columns}
        for interview in application.interviews
    ]
    return result


# =========================================================
# GET RECRUITER APPLICATIONS
# =========================================================

@router.get("")
def get_recruiter_applications(
    page: int = Query(1, ge=1),
    page_size: int = Query(20, ge=1, le=100),

    search: str | None = Query(None),
    status_filter: str | None = Query(None, alias="status"),
    job_id: int | None = Query(None),

    min_ai_score: int | None = Query(None, ge=0, le=100),
    max_ai_score: int | None = Query(None, ge=0, le=100),

    db: Session = Depends(get_db),
    current_user: User = Depends(require_recruiter),
):
    """
    Get applications belonging to jobs owned by the recruiter.
    Supports search, filters, and pagination.
    """

    query = (
        db.query(Application)
        .join(Application.job)
        .join(Application.candidate)
        .options(
            joinedload(Application.job),
            joinedload(Application.candidate),

        )
        .filter(
            Application.job.has(
                recruiter_id=current_user.id
            )
        )
    )

    # -----------------------------------------------------
    # SEARCH
    # -----------------------------------------------------

    if search and search.strip():
        search_term = f"%{search.strip()}%"

        query = query.filter(
            or_(
                User.full_name.ilike(search_term),
                User.email.ilike(search_term),
            )
        )

    # -----------------------------------------------------
    # STATUS FILTER
    # -----------------------------------------------------

    if status_filter:
        query = query.filter(
            Application.status == status_filter
        )

    # -----------------------------------------------------
    # JOB FILTER
    # -----------------------------------------------------

    if job_id:
        query = query.filter(
            Application.job_id == job_id
        )

    # -----------------------------------------------------
    # AI SCORE FILTER
    # -----------------------------------------------------

    if min_ai_score is not None:
        query = query.filter(
            Application.ai_score >= min_ai_score
        )

    if max_ai_score is not None:
        query = query.filter(
            Application.ai_score <= max_ai_score
        )

    # -----------------------------------------------------
    # TOTAL
    # -----------------------------------------------------

    total = query.with_entities(
        func.count(Application.id)
    ).scalar()

    # -----------------------------------------------------
    # PAGINATION
    # -----------------------------------------------------

    offset = (page - 1) * page_size

    applications = (
        query
        .order_by(Application.applied_at.desc())
        .offset(offset)
        .limit(page_size)
        .all()
    )

    total_pages = (
        (total + page_size - 1) // page_size
        if total
        else 0
    )

    # -----------------------------------------------------
    # RESPONSE
    # -----------------------------------------------------

    return {
        "items": [_application_response(application) for application in applications],
        "page": page,
        "page_size": page_size,
        "total": total,
        "total_pages": total_pages,
    }


# =========================================================
# GET SINGLE APPLICATION
# =========================================================

@router.get("/{application_id}")
def get_recruiter_application(
    application_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(require_recruiter),
):
    """
    Get a single application belonging to the recruiter.
    """

    application = (
        db.query(Application)
        .join(Application.job)
        .options(
            joinedload(Application.job),
            joinedload(Application.candidate),
            selectinload(Application.interviews),
            selectinload(Application.events),
        )
        .filter(
            Application.id == application_id,
            Application.job.has(
                recruiter_id=current_user.id
            ),
        )
        .first()
    )

    if not application:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Application not found",
        )

    return _application_response(application)


# =========================================================
# UPDATE APPLICATION STATUS
# =========================================================

@router.patch("/{application_id}/status")
def update_application_status(
    application_id: int,
    data:ApplicationStatusUpdate,
    db: Session = Depends(get_db),
    current_user: User = Depends(require_recruiter),
):
    """
    Update application status and create a timeline event.
    """

    application = (
        db.query(Application)
        .join(Application.job)
        .filter(
            Application.id == application_id,
            Application.job.has(
                recruiter_id=current_user.id
            ),
        )
        .first()
    )

    if not application:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Application not found",
        )

    allowed_statuses = {
        "applied",
        "screening",
        "screened",
        "shortlisted",
        "interview_scheduled",
        "interview_completed",
        "selected",
        "rejected",
        "offer_sent",
        "hired",
        "withdrawn",
    }
    new_status=data.status

    if new_status not in allowed_statuses:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"Invalid application status: {new_status}",
        )

    old_status = application.status

    if old_status == new_status:
        return _application_response(application)

    application.status = new_status

    event = ApplicationEvent(
        application_id=application.id,
        performed_by=current_user.id,
        event_type=new_status,
        from_status=old_status,
        to_status=new_status,
    )

    db.add(event)
    db.commit()
    db.refresh(application)

    return _application_response(application)
