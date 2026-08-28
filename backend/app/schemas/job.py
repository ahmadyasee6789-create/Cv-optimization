from pydantic import BaseModel
from datetime import datetime


class JobCreate(BaseModel):
    title: str
    company_name: str
    description: str
    requirements: str | None = None
    location: str | None = None
    salary_min: int | None = None
    salary_max: int | None = None


class JobResponse(JobCreate):
    id: int
    recruiter_id: int
    status: str
    created_at: datetime

    class Config:
        from_attributes = True
from pydantic import BaseModel
from typing import Optional
from enum import Enum

class JobStatusEnum(str, Enum):
    open = "open"
    closed = "closed"

class JobUpdate(BaseModel):
    title: str | None = None
    company_name: str | None = None
    description: str | None = None
    requirements: str | None = None
    location: str | None = None
    salary_min: int | None = None
    salary_max: int | None = None

class JobStatusUpdate(BaseModel):
    status: JobStatusEnum
class ApplicationResponse(BaseModel):
        id: int
        job_id: int
        candidate_id: int
        status: str
        applied_at: datetime

        class Config:
            from_attributes = True