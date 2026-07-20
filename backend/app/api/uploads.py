from fastapi import APIRouter, UploadFile, File
import shutil
import os

from app.ai.resume_parser import parse_resume

router = APIRouter(tags=["Upload"])

# Upload folder
UPLOAD_FOLDER = "uploads"

# Create uploads folder if it doesn't exist
os.makedirs(UPLOAD_FOLDER, exist_ok=True)


@router.post("/upload")
async def upload_resume(file: UploadFile = File(...)):
    """
    Upload a resume and parse its contents.
    """

    # Allow only PDF and DOCX files
    allowed_extensions = [".pdf", ".docx"]
    extension = os.path.splitext(file.filename)[1].lower()

    if extension not in allowed_extensions:
        return {
            "success": False,
            "message": "Only PDF and DOCX files are allowed."
        }

    # Save uploaded file
    path = os.path.join(UPLOAD_FOLDER, file.filename)

    with open(path, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)

    # Parse resume
    try:
        candidate = parse_resume(path)

        return {
            "success": True,
            "message": "Resume uploaded and parsed successfully.",
            "filename": file.filename,
            "candidate": candidate
        }

    except Exception as e:
        return {
            "success": False,
            "message": f"Resume parsing failed: {str(e)}"
        }