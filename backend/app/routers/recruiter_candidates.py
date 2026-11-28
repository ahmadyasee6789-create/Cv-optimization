# app/routers/recruiter_candidates.py
from fastapi import APIRouter, Depends, HTTPException, Query, status
from pydantic import BaseModel, Field, field_validator
from sqlalchemy import or_, func
from sqlalchemy.orm import Session, joinedload

from app.database.dependencies import get_db
from app.auth.security import require_recruiter
from app.models.users import User
from app.models.jobs import Job
from app.models.applications import Application
from app.models.candidate_note import CandidateNote

router = APIRouter(prefix="/recruiter/candidates", tags=["Recruiter Candidates"])


class CandidateNoteCreate(BaseModel):
    note: str = Field(min_length=1, max_length=2000)

    @field_validator("note")
    @classmethod
    def strip_and_validate_note(cls, value: str) -> str:
        value = value.strip()
        if not value:
            raise ValueError("Note must contain non-whitespace characters")
        if len(value) > 2000:
            raise ValueError("Note must be at most 2000 characters")
        return value


def _candidate_has_recruiter_application(
    candidate_id: int,
    recruiter_id: int,
    db: Session,
) -> bool:
    return (
        db.query(Application.id)
        .join(Job, Job.id == Application.job_id)
        .filter(
            Application.candidate_id == candidate_id,
            Job.recruiter_id == recruiter_id,
        )
        .first()
        is not None
    )


def _note_response(note: CandidateNote) -> dict:
    return {
        "id": note.id,
        "candidate_id": note.candidate_id,
        "note": note.note,
        "tags": note.tags,
        "created_at": note.created_at,
    }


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


@router.get("/{candidate_id}/notes")
def list_candidate_notes(
    candidate_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(require_recruiter),
):
    if not _candidate_has_recruiter_application(candidate_id, current_user.id, db):
        raise HTTPException(status.HTTP_404_NOT_FOUND, "Candidate not found")

    notes = (
        db.query(CandidateNote)
        .filter(
            CandidateNote.recruiter_id == current_user.id,
            CandidateNote.candidate_id == candidate_id,
        )
        .order_by(CandidateNote.created_at.desc())
        .all()
    )
    return [_note_response(note) for note in notes]


@router.post("/{candidate_id}/notes", status_code=status.HTTP_201_CREATED)
def create_candidate_note(
    candidate_id: int,
    payload: CandidateNoteCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(require_recruiter),
):
    if not _candidate_has_recruiter_application(candidate_id, current_user.id, db):
        raise HTTPException(status.HTTP_404_NOT_FOUND, "Candidate not found")

    note = CandidateNote(
        recruiter_id=current_user.id,
        candidate_id=candidate_id,
        note=payload.note,
    )
    db.add(note)
    db.commit()
    db.refresh(note)
    return _note_response(note)


@router.delete("/{candidate_id}/notes/{note_id}", status_code=status.HTTP_200_OK)
def delete_candidate_note(
    candidate_id: int,
    note_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(require_recruiter),
):
    if not _candidate_has_recruiter_application(candidate_id, current_user.id, db):
        raise HTTPException(status.HTTP_404_NOT_FOUND, "Candidate not found")

    note = (
        db.query(CandidateNote)
        .filter(
            CandidateNote.id == note_id,
            CandidateNote.candidate_id == candidate_id,
            CandidateNote.recruiter_id == current_user.id,
        )
        .first()
    )
    if note is None:
        raise HTTPException(status.HTTP_404_NOT_FOUND, "Note not found")

    db.delete(note)
    db.commit()
    return {"detail": "Note deleted"}
