import json
from fastapi import APIRouter, File, UploadFile, Form, HTTPException
from typing import Optional
from app.services.pdf_parser import extract_text_from_pdf
from app.services.github_scraper import fetch_github_profile
from app.services.analyzer import analyze_profile
from app.models import AnalysisResult

router = APIRouter()

@router.post("/analyze", response_model=AnalysisResult)
async def analyze_endpoint(
    resume: UploadFile = File(None),
    resume_text_raw: Optional[str] = Form(None),
    github_username: Optional[str] = Form(None),
    job_description: Optional[str] = Form(None)
):
    # 1. Get Resume Text
    resume_text = ""
    if resume:
        if resume.content_type != "application/pdf":
            raise HTTPException(400, "Only PDF files are supported.")
        bytes_data = await resume.read()
        resume_text = extract_text_from_pdf(bytes_data)
    elif resume_text_raw:
        resume_text = resume_text_raw
    else:
        raise HTTPException(400, "Must provide either a PDF resume or raw text.")

    if not resume_text.strip():
        raise HTTPException(400, "Could not extract any text from the provided resume.")

    # 2. Get GitHub Data
    gh_data = None
    if github_username:
        gh_data = fetch_github_profile(github_username)
        # Log error or inject warning if failed
        
    # 3. Analyze
    result = analyze_profile(resume_text, github_data=gh_data, job_description=job_description)
    return result
