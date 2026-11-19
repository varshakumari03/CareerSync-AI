from fastapi import FastAPI, UploadFile, File, Form, HTTPException
from fastapi.middleware.cors import CORSMiddleware
import fitz
import re

app = FastAPI(title="Resume Analyzer API", version="1.0.0")
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

SKILLS = [
    "python", "java", "javascript", "typescript", "c++", "c", "html", "css",
    "react", "node.js", "express", "mongodb", "mysql", "postgresql", "sql",
    "machine learning", "deep learning", "nlp", "pandas", "numpy", "scikit-learn",
    "tensorflow", "pytorch", "flask", "fastapi", "django", "git", "github",
    "docker", "aws", "azure", "linux", "rest api", "data structures",
    "algorithms", "communication", "problem solving", "excel", "power bi"
]

def extract_skills(text: str):
    normalized = text.lower()
    found = []
    for skill in SKILLS:
        pattern = r"(?<![a-z0-9])" + re.escape(skill.lower()) + r"(?![a-z0-9])"
        if re.search(pattern, normalized):
            found.append(skill)
    return sorted(set(found), key=str.lower)

@app.get("/health")
def health():
    return {"success": True, "message": "Resume analyzer is running"}

@app.post("/analyze")
async def analyze_resume(
    file: UploadFile = File(...),
    job_description: str = Form("")
):
    if file.content_type != "application/pdf" and not (file.filename or "").lower().endswith(".pdf"):
        raise HTTPException(status_code=400, detail="Please upload a PDF file")
    content = await file.read()
    if len(content) > 5 * 1024 * 1024:
        raise HTTPException(status_code=413, detail="PDF must be 5 MB or smaller")
    if not content:
        raise HTTPException(status_code=400, detail="The uploaded file is empty")

    try:
        doc = fitz.open(stream=content, filetype="pdf")
        resume_text = "\n".join(page.get_text() for page in doc).strip()
        doc.close()
    except Exception:
        raise HTTPException(status_code=400, detail="Could not read this PDF. Try another PDF.")

    if not resume_text:
        raise HTTPException(status_code=422, detail="No selectable text found. Scanned PDFs need OCR, which is not included yet.")

    resume_skills = extract_skills(resume_text)
    jd_skills = extract_skills(job_description) if job_description.strip() else []
    matched = sorted(set(resume_skills) & set(jd_skills), key=str.lower)
    missing = sorted(set(jd_skills) - set(resume_skills), key=str.lower)
    score = round((len(matched) / len(jd_skills)) * 100) if jd_skills else None

    return {
        "file_name": file.filename,
        "word_count": len(resume_text.split()),
        "resume_skills": resume_skills,
        "job_description_skills": jd_skills,
        "matched_skills": matched,
        "missing_skills": missing,
        "match_percentage": score,
        "extracted_text_preview": resume_text[:1200]
    }
