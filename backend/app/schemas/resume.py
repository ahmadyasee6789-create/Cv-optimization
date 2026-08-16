from pydantic import BaseModel
from typing import Optional, List


class PersonalInformation(BaseModel):
    full_name: str
    job_title: Optional[str] = None
    email: Optional[str] = None
    phone: Optional[str] = None
    location: Optional[str] = None
    linkedin: Optional[str] = None
    github: Optional[str] = None


class ResumeCreate(BaseModel):
    personal: PersonalInformation

    summary: Optional[str] = None

    experience: List[dict] = []

    education: List[dict] = []

    skills: List[str] = []

    projects: List[dict] = []

    certifications: List[dict] = []
    template:str="ats"