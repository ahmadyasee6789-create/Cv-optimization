from sqlalchemy.dialects.postgresql import JSONB
from sqlalchemy.orm import  Mapped, mapped_column, relationship
from sqlalchemy import ForeignKey, String,DateTime,func,Text
from app.database.database import Base
from datetime import datetime
class Resume(Base):
    __tablename__="resumes"
    source:Mapped[str]=mapped_column(String,nullable=False,server_default="upload")
    user_id: Mapped[int] = mapped_column(ForeignKey("users.id"), nullable=False, index=True)
    id:Mapped[int]=mapped_column(primary_key=True)
    filename:Mapped[str]=mapped_column(String,nullable=True)
    original_name:Mapped[str]=mapped_column(String,nullable=True)
    file_path:Mapped[str]=mapped_column(String,nullable=True)
    extracted_text:Mapped[str]=mapped_column(Text,nullable=True)
    parsed_data:Mapped[JSONB]=mapped_column(JSONB,nullable=True)
    template: Mapped[str] = mapped_column(
        String,
        nullable=False,
        server_default="ats"
    )
    analysis_result:Mapped[JSONB]=mapped_column(JSONB,nullable=True)
    optimized_resume:Mapped[JSONB]=mapped_column(JSONB,nullable=True)
    optimized_analysis_result:Mapped[JSONB]=mapped_column(JSONB,nullable=True)
    generated_pdf:Mapped[str]=mapped_column(String,nullable=True)
    job_description:Mapped[str]=mapped_column(String,nullable=True)
    updated_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True),
        server_default=func.now(),
        onupdate=func.now()
    )
    uploaded_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True),
        server_default=func.now()
    )
    user: Mapped["User"] = relationship("User", back_populates="resumes")
    cover_letters: Mapped[list["CoverLetter"]] = relationship(
        back_populates="resume", cascade="all, delete-orphan"
    )
