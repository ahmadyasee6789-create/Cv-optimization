from typing import Any, Literal

from pydantic import BaseModel, ConfigDict, Field


class ResumeParseOutput(BaseModel):
    model_config = ConfigDict(extra="ignore")
    name: str = ""
    summary: str = ""
    skills: list[str] = Field(default_factory=list)
    experience: list[dict[str, Any]] = Field(default_factory=list)
    education: list[dict[str, Any]] = Field(default_factory=list)
    projects: list[dict[str, Any]] = Field(default_factory=list)
    certifications: list[dict[str, Any] | str] = Field(default_factory=list)
    languages: list[str] = Field(default_factory=list)
    email: str = ""
    phone: str = ""
    linkedin: str = ""
    github: str = ""


class ATSBreakdown(BaseModel):
    contact: int = Field(ge=0, le=100)
    summary: int = Field(ge=0, le=100)
    skills: int = Field(ge=0, le=100)
    experience: int = Field(ge=0, le=100)
    education: int = Field(ge=0, le=100)
    projects: int = Field(ge=0, le=100)
    completeness: int = Field(ge=0, le=100)


class ATSOutput(BaseModel):
    overall_score: int = Field(ge=0, le=100)
    job_match_score: int | None = Field(default=None, ge=0, le=100)
    breakdown: ATSBreakdown
    missing_keywords: list[str]
    matched_keywords: list[str]
    strengths: list[str]
    weaknesses: list[str]
    suggestions: list[str]
    section_feedback: dict[str, str]


class PersonalResumeOutput(BaseModel):
    full_name: str = ""
    job_title: str = ""
    email: str = ""
    phone: str = ""
    location: str = ""
    linkedin: str = ""
    github: str = ""


class OptimizedResumeOutput(BaseModel):
    personal: PersonalResumeOutput
    summary: str = ""
    experience: list[dict[str, Any]] = Field(default_factory=list)
    education: list[dict[str, Any]] = Field(default_factory=list)
    skills: list[str] = Field(default_factory=list)
    projects: list[dict[str, Any]] = Field(default_factory=list)
    certifications: list[dict[str, Any] | str] = Field(default_factory=list)


class ScreeningAnalysis(BaseModel):
    summary: str
    skills_match: int = Field(ge=0, le=100)
    experience_match: int = Field(ge=0, le=100)
    education_match: int = Field(ge=0, le=100)
    strengths: list[str]
    missing_skills: list[str]
    concerns: list[str]


class ScreeningOutput(BaseModel):
    score: int = Field(ge=0, le=100)
    recommendation: Literal["strong_match", "good_match", "weak_match", "not_a_match"]
    analysis: ScreeningAnalysis
