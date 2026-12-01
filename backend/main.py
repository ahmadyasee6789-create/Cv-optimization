from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.routers import resume_upload
from app.routers import analyze_resume
from app.routers import optimize_resume
from app.routers import download_resume
from app.routers import resume_preview
from app.routers import create_resume
from app.routers import  cover_letter
from app .routers import jobs
from app.routers import auth
from app.routers import applications
from app.routers import recruiter_application
from app.routers import job_applications
from app.routers import recruiter_candidates
from app.routers import recruiter_dashboard
app = FastAPI(title="CV Optimizer API")
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],

)
app.include_router(resume_upload.router)
app.include_router(analyze_resume.router)
app.include_router(optimize_resume.router)
app.include_router(download_resume.router)
app.include_router(resume_preview.router)
app.include_router(create_resume.router)
app.include_router(cover_letter.router)
app.include_router(jobs.router)
app.include_router(auth.router)
app.include_router(applications.router)
app.include_router(recruiter_application.router)
app.include_router(job_applications.router)
app.include_router(recruiter_candidates.router)
app.include_router(recruiter_dashboard.router)
