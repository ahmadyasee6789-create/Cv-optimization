import fitz
from docx import Document
import os
from fastapi import HTTPException
def extract_text(file_path:str)-> str:
    if file_path.endswith(".pdf"):
       text=""
       with fitz.open(file_path) as pdf:
         for page in pdf:
           text += page.get_text("text") +"\n"
       return text

    elif file_path.endswith(".docx"):
        text=""
        doc=Document(file_path)
        for para in doc.paragraphs:
            text+=para.text+"\n"
        return text

    else:
        raise HTTPException(status_code=400,detail="only upload pdf or docx")
