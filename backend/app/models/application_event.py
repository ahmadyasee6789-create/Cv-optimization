from datetime import datetime

from sqlalchemy import (
    String,
    Text,
    ForeignKey,
    DateTime,
    JSON,
    func,
)
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.database.database import Base


class ApplicationEvent(Base):
    __tablename__ = "application_events"

    id: Mapped[int] = mapped_column(
        primary_key=True,
        index=True,
    )

    application_id: Mapped[int] = mapped_column(
        ForeignKey("applications.id", ondelete="CASCADE"),
        nullable=False,
        index=True,
    )

    # User/recruiter who caused the event.
    # Nullable because some events are system/AI generated.
    performed_by: Mapped[int | None] = mapped_column(
        ForeignKey("users.id"),
        nullable=True,
        index=True,
    )

    # Examples:
    # "application_submitted"
    # "ai_screening_started"
    # "ai_screening_completed"
    # "shortlisted"
    # "rejected"
    # "interview_scheduled"
    # "interview_completed"
    # "selected"
    # "offer_sent"
    # "hired"
    event_type: Mapped[str] = mapped_column(
        String,
        nullable=False,
        index=True,
    )

    # Useful when the event changes application status.
    from_status: Mapped[str | None] = mapped_column(
        String,
        nullable=True,
    )

    to_status: Mapped[str | None] = mapped_column(
        String,
        nullable=True,
    )

    # Optional extra information.
    # Example: AI score, rejection reason, interview ID, etc.
    event_data: Mapped[dict | None] = mapped_column(
        JSON,
        nullable=True,
    )

    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True),
        server_default=func.now(),
        nullable=False,
        index=True,
    )

    # Relationships
    application: Mapped["Application"] = relationship(
        back_populates="events",
    )

    performer: Mapped["User | None"] = relationship(
        foreign_keys=[performed_by],
    )

    def __repr__(self) -> str:
        return (
            f"<ApplicationEvent "
            f"id={self.id} "
            f"application_id={self.application_id} "
            f"event_type={self.event_type}>"
        )