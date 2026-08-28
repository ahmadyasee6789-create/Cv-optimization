from datetime import datetime

from sqlalchemy import (
    String,
    Text,
    Integer,
    ForeignKey,
    DateTime,
    func,
)
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.database.database import Base


class Interview(Base):
    __tablename__ = "interviews"

    id: Mapped[int] = mapped_column(
        primary_key=True,
        index=True,
    )

    application_id: Mapped[int] = mapped_column(
        ForeignKey("applications.id", ondelete="CASCADE"),
        nullable=False,
        index=True,
    )

    # Recruiter/interviewer conducting the interview.
    interviewer_id: Mapped[int] = mapped_column(
        ForeignKey("users.id"),
        nullable=False,
        index=True,
    )

    # Examples:
    # "phone"
    # "technical"
    # "hr"
    # "final"
    interview_type: Mapped[str] = mapped_column(
        String,
        nullable=False,
    )

    # Examples:
    # "scheduled"
    # "completed"
    # "cancelled"
    # "rescheduled"
    status: Mapped[str] = mapped_column(
        String,
        default="scheduled",
        nullable=False,
        index=True,
    )

    scheduled_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True),
        nullable=False,
        index=True,
    )

    duration_minutes: Mapped[int] = mapped_column(
        Integer,
        default=45,
        nullable=False,
    )

    # Examples:
    # "video"
    # "phone"
    # "onsite"
    interview_mode: Mapped[str] = mapped_column(
        String,
        nullable=False,
    )

    meeting_url: Mapped[str | None] = mapped_column(
        Text,
        nullable=True,
    )

    location: Mapped[str | None] = mapped_column(
        Text,
        nullable=True,
    )

    notes: Mapped[str | None] = mapped_column(
        Text,
        nullable=True,
    )

    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True),
        server_default=func.now(),
        nullable=False,
    )

    updated_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True),
        server_default=func.now(),
        onupdate=func.now(),
        nullable=False,
    )

    # Relationships
    application: Mapped["Application"] = relationship(
        back_populates="interviews",
    )

    interviewer: Mapped["User"] = relationship(
        foreign_keys=[interviewer_id],
    )

    def __repr__(self) -> str:
        return (
            f"<Interview "
            f"id={self.id} "
            f"application_id={self.application_id} "
            f"type={self.interview_type} "
            f"status={self.status}>"
        )