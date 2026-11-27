from fastapi import APIRouter,Depends, HTTPException,File, UploadFile
import os
from sqlalchemy.orm import Session
import uuid
from os.path import basename,splitext
from app.models.resume import Resume
from app.database.dependencies import get_db
from app.auth.security import get_current_user
from app.models.users import User
from app.services.text_extraction import extract_text

MAX_FILE_SIZE = 10 * 1024 * 1024  # 10 MB
UPLOAD_DIR="upload"
router=APIRouter(
    prefix="/resume",
    tags=["Resume"]
)
os.makedirs(UPLOAD_DIR,exist_ok=True)
allowed_extensions={".pdf",".docx"}
@router.post("/upload")
async def upload_file(
        file:UploadFile=File(...),
        db:Session=Depends(get_db),
        current_user: User = Depends(get_current_user),
):
    filename=basename(file.filename)
    name,ext=splitext(filename)
    if ext.lower() not in allowed_extensions:
        raise HTTPException(status_code=400,detail="Unsupported file type")
    safe_filename=f"{uuid.uuid4()}{ext}"
    filepath=os.path.join(UPLOAD_DIR,safe_filename)

    contents=await file.read()
    if not contents:
        raise HTTPException(status_code=400,detail="File is empty")
    if len(contents)>MAX_FILE_SIZE:
        raise HTTPException(status_code=400,detail="File exceeds 10MB")
    with open(filepath, "wb") as buffer:
        buffer.write(contents)
    resume=Resume(
        filename=safe_filename,
        original_name=filename,
        file_path=filepath,
        user_id=current_user.id,

    )
    try:
        db.add(resume)
        db.commit()
        db.refresh(resume)
    except Exception:
        db.rollback()
        if os.path.exists(filepath):
            os.remove(filepath)
        raise
    return {
        "resume_id":resume.id,
        "message":"File uploaded successfully",
        "original_filename":file.filename,
        "saved_filename":safe_filename,
        "content_type":file.content_type
    }


