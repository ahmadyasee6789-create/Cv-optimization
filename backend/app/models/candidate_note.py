from sqlalchemy import Column, Integer, Text, DateTime, ForeignKey, func

from app.database.database import Base
from sqlalchemy.dialects.postgresql import JSONB
class CandidateNote(Base):
    __tablename__ = "candidate_notes"
    id = Column(Integer, primary_key=True)
    recruiter_id = Column(Integer, ForeignKey("users.id"), index=True, nullable=False)
    candidate_id = Column(Integer, ForeignKey("users.id"), index=True, nullable=False)
    note = Column(Text, nullable=False)
    tags = Column(JSONB, default=list)
    created_at = Column(DateTime, server_default=func.now())