# AI-Powered Job Tracker and Resume Analyzer

A full-stack placement-project starter built with React + Vite, Node.js + Express, MongoDB, and a Python FastAPI resume-analysis service.

## Features
- User registration and login with bcrypt password hashing and JWT authentication
- Private job application CRUD (each user sees only their own applications)
- Dashboard statistics for Applied, Interview, Selected, and Rejected applications
- PDF resume upload and text extraction
- Rule-based skill extraction and job-description matching with matched/missing skills
- Responsive React interface

> Resume analysis is a practical baseline, not a certified ATS score. Skill extraction uses a configurable keyword dictionary and should be extended for production use.

## Requirements
- Node.js 18+
- Python 3.10+
- MongoDB Atlas account or local MongoDB
- Git (optional)

## 1. Configure MongoDB and backend
1. Create a MongoDB database (Atlas free tier is fine).
2. Copy `backend/.env.example` to `backend/.env`.
3. Set `MONGO_URI` to your MongoDB connection string and set a long random `JWT_SECRET`.

In a terminal:
```bash
cd backend
npm install
npm run dev
```
Backend runs at `http://localhost:5000`.

## 2. Start Python resume analyzer
Open a second terminal:
```bash
cd resume-analyzer
python -m venv .venv
# Windows PowerShell:
.venv\Scripts\Activate.ps1
# Windows CMD:
.venv\Scripts\activate.bat
pip install -r requirements.txt
uvicorn main:app --reload --port 8000
```
Analyzer runs at `http://localhost:8000`. API docs: `http://localhost:8000/docs`.

## 3. Start React frontend
Open a third terminal:
```bash
cd frontend
npm install
npm run dev
```
Open the URL printed by Vite, usually `http://localhost:5173`.

## 4. Use the app
1. Register a new account.
2. Log in.
3. Add and manage job applications.
4. Open Resume Analyzer, upload a PDF, paste a job description, and analyze it.

## API overview
### Auth
- `POST /api/auth/register` `{ name, email, password }`
- `POST /api/auth/login` `{ email, password }`
- `GET /api/auth/me` (Bearer token)

### Jobs (all require Bearer token)
- `GET /api/jobs`
- `POST /api/jobs` `{ companyName, jobRole, jobLocation, applicationDate, status, jobDescription, jobUrl }`
- `PUT /api/jobs/:id`
- `DELETE /api/jobs/:id`
- `GET /api/jobs/stats/summary`

### Python analyzer
- `GET /health`
- `POST /analyze` multipart form fields: `file` (PDF), `job_description` (text)

## Project structure
```text
AI-Job-Tracker/
├── backend/
│   ├── config/db.js
│   ├── middleware/auth.js
│   ├── models/User.js
│   ├── models/Job.js
│   ├── routes/authRoutes.js
│   ├── routes/jobRoutes.js
│   ├── .env.example
│   └── server.js
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── api.js
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── styles.css
│   ├── index.html
│   └── package.json
└── resume-analyzer/
    ├── main.py
    └── requirements.txt
```

## Security and limitations
- Never commit `.env`, uploaded resumes, or secrets.
- Configure MongoDB Atlas Network Access for your own IP rather than allowing all IPs.
- The analyzer accepts PDF files only and enforces a 5 MB limit.
- This is a portfolio-ready learning project. Before public production deployment, add rate limiting, email verification, password reset, malware scanning, HTTPS, logging, and stronger file-storage controls.
