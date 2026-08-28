from app.database.database import Base
from sqlalchemy.orm import Mapped, mapped_column, relationship
from datetime import datetime
from sqlalchemy import (
    String,
    Text,
    Integer,
    Boolean,
    ForeignKey,
    DateTime,
    UniqueConstraint,
    func,
JSON,
)


class Application(Base):
    __tablename__ = "applications"

    __table_args__ = (
        UniqueConstraint(
            "job_id",
            "candidate_id",
            name="uq_job_candidate",
        ),
    )

    id: Mapped[int] = mapped_column(
        primary_key=True,
        index=True,
    )

    job_id: Mapped[int] = mapped_column(
        ForeignKey("jobs.id"),
        nullable=False,
        index=True,
    )

    candidate_id: Mapped[int] = mapped_column(
        ForeignKey("users.id"),
        nullable=False,
        index=True,
    )

    # --------------------------------------------------
    # Application documents
    # --------------------------------------------------

    resume_url: Mapped[str] = mapped_column(
        Text,
        nullable=False,
    )

    resume_filename: Mapped[str] = mapped_column(
        String,
        nullable=False,
    )

    cover_letter: Mapped[str | None] = mapped_column(
        Text,
        nullable=True,
    )

    used_optimized_cv: Mapped[bool] = mapped_column(
        Boolean,
        default=False,
        nullable=False,
    )

    # --------------------------------------------------
    # Application status
    # --------------------------------------------------

    status: Mapped[str] = mapped_column(
        String,
        default="applied",
        nullable=False,
        index=True,
    )

    # --------------------------------------------------
    # AI screening
    # --------------------------------------------------

    ai_screening_status: Mapped[str] = mapped_column(
        String,
        default="pending",
        nullable=False,
        index=True,
    )

    ai_score: Mapped[int | None] = mapped_column(
        Integer,
        nullable=True,
    )

    ai_recommendation: Mapped[str | None] = mapped_column(
        String,
        nullable=True,
    )

    ai_analysis: Mapped[dict | None] = mapped_column(
        JSON,
        nullable=True,
    )

    ai_screened_at: Mapped[datetime | None] = mapped_column(
        DateTime(timezone=True),
        nullable=True,
    )

    # --------------------------------------------------
    # Timestamps
    # --------------------------------------------------

    applied_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True),
        server_default=func.now(),
    )

    updated_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True),
        server_default=func.now(),
        onupdate=func.now(),
    )

    # --------------------------------------------------
    # Relationships
    # --------------------------------------------------

    job: Mapped["Job"] = relationship(
        back_populates="applications",
    )

    candidate: Mapped["User"] = relationship(
        back_populates="applications",
    )
    events: Mapped[list["ApplicationEvent"]] = relationship(
        back_populates="application",
        cascade="all, delete-orphan",
        order_by="ApplicationEvent.created_at",
    )

    interviews: Mapped[list["Interview"]] = relationship(
        back_populates="application",
        cascade="all, delete-orphan",
        order_by="Interview.scheduled_at",
    )

    def __repr__(self) -> str:
        return (
            f"<Application "
            f"id={self.id} "
            f"job_id={self.job_id} "
            f"candidate_id={self.candidate_id} "
            f"status={self.status}>"
        )