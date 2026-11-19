
import React, { useState } from "react";
import {
  UploadCloud,
  FileText,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  XCircle,
  Target,
  Brain,
  TrendingUp
} from "lucide-react";
import { analyzer } from "../api";

export default function Analyzer() {
  const [file, setFile] = useState(null);
  const [jd, setJd] = useState("");
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [dragging, setDragging] = useState(false);

  function selectFile(selectedFile) {
    setError("");
    setResult(null);

    if (!selectedFile) return;

    if (
      selectedFile.type !== "application/pdf" &&
      !selectedFile.name.toLowerCase().endsWith(".pdf")
    ) {
      setError("Please upload a PDF file.");
      return;
    }

    if (selectedFile.size > 5 * 1024 * 1024) {
      setError("File size must be less than 5 MB.");
      return;
    }

    setFile(selectedFile);
  }

  async function submit(e) {
    e.preventDefault();
    setError("");
    setResult(null);

    if (!file) {
      setError("Please choose your resume PDF first.");
      return;
    }

    const body = new FormData();
    body.append("file", file);
    body.append("job_description", jd);

    setBusy(true);

    try {
      const { data } = await analyzer.post("/analyze", body, {
        headers: {
          "Content-Type": "multipart/form-data"
        }
      });

      setResult(data);
    } catch (err) {
      setError(
        err.response?.data?.detail ||
        "Analyzer service is unavailable. Start the Python service on port 8000."
      );
    } finally {
      setBusy(false);
    }
  }

  const percentage = result?.match_percentage;
  const score = percentage == null
    ? 0
    : Math.min(100, Math.max(0, Number(percentage) || 0));

  return (
    <div className="resume-page">
      <style>{`
        .resume-page {
          width: 100%;
          color: #1e293b;
          padding-bottom: 30px;
        }

        .resume-page * {
          box-sizing: border-box;
        }

        .resume-page .resume-hero {
          padding: 30px;
          border-radius: 20px;
          background: linear-gradient(120deg, #172554, #4338ca, #7c3aed);
          color: white;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 20px;
          margin-bottom: 25px;
          position: relative;
          overflow: hidden;
        }

        .resume-page .hero-content {
          position: relative;
          z-index: 1;
        }

        .resume-page .hero-label {
          color: #c7d2fe;
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 2px;
          display: flex;
          align-items: center;
          gap: 8px;
          margin-bottom: 12px;
        }

        .resume-page .resume-hero h1 {
          color: white;
          font-size: 29px;
          margin: 0 0 9px;
        }

        .resume-page .resume-hero p {
          color: #e0e7ff;
          margin: 0;
          font-size: 14px;
        }

        .resume-page .hero-icon {
          width: 85px;
          height: 85px;
          border-radius: 22px;
          display: grid;
          place-items: center;
          background: rgba(255,255,255,.13);
          border: 1px solid rgba(255,255,255,.2);
          position: relative;
          z-index: 1;
          flex-shrink: 0;
        }

        .resume-page .analyzer-layout {
          display: grid;
          grid-template-columns: minmax(280px, .9fr) minmax(0, 1.1fr);
          gap: 22px;
          align-items: start;
        }

        .resume-page .analyzer-panel {
          background: white;
          border: 1px solid #e8edf5;
          border-radius: 17px;
          padding: 23px;
          box-shadow: 0 3px 12px rgba(15,23,42,.025);
          min-width: 0;
        }

        .resume-page .panel-heading {
          display: flex;
          align-items: center;
          gap: 13px;
          margin-bottom: 22px;
        }

        .resume-page .heading-icon {
          width: 43px;
          height: 43px;
          border-radius: 12px;
          display: grid;
          place-items: center;
          background: #ede9fe;
          color: #7c3aed;
          flex-shrink: 0;
        }

        .resume-page .panel-heading h2 {
          margin: 0 0 5px;
          font-size: 17px;
          color: #172554;
        }

        .resume-page .panel-heading p {
          margin: 0;
          font-size: 12px;
          color: #94a3b8;
        }

        .resume-page .upload-zone {
          border: 2px dashed #c7d2fe;
          border-radius: 15px;
          background: #f8faff;
          min-height: 180px;
          padding: 25px 15px;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          gap: 11px;
          text-align: center;
          cursor: pointer;
          transition: .2s;
          color: #6366f1;
          margin-bottom: 23px;
        }

        .resume-page .upload-zone:hover,
        .resume-page .upload-zone.dragging {
          border-color: #6366f1;
          background: #eef2ff;
        }

        .resume-page .upload-zone strong {
          color: #334155;
          font-size: 14px;
          max-width: 100%;
          overflow-wrap: anywhere;
        }

        .resume-page .upload-zone span {
          color: #94a3b8;
          font-size: 11px;
        }

        .resume-page .upload-zone input {
          display: none;
        }

        .resume-page .selected-file {
          display: flex;
          align-items: center;
          gap: 9px;
          padding: 10px 12px;
          border-radius: 10px;
          background: #f0fdf4;
          color: #047857;
          font-size: 12px;
          margin: -10px 0 20px;
          overflow-wrap: anywhere;
        }

        .resume-page .form-label {
          display: block;
          font-size: 13px;
          font-weight: 700;
          color: #334155;
          margin-bottom: 9px;
        }

        .resume-page textarea {
          width: 100%;
          border: 1px solid #e2e8f0;
          border-radius: 12px;
          padding: 14px;
          min-height: 170px;
          resize: vertical;
          outline: none;
          font-family: inherit;
          font-size: 13px;
          color: #334155;
          background: #fff;
          transition: .2s;
        }

        .resume-page textarea:focus {
          border-color: #818cf8;
          box-shadow: 0 0 0 3px #e0e7ff;
        }

        .resume-page textarea::placeholder {
          color: #a0aec0;
        }

        .resume-page .analyze-button {
          width: 100%;
          border: none;
          border-radius: 11px;
          padding: 14px;
          background: linear-gradient(100deg, #4f46e5, #7c3aed);
          color: white;
          font-size: 14px;
          font-weight: 700;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 9px;
          cursor: pointer;
          margin-top: 18px;
          transition: .2s;
        }

        .resume-page .analyze-button:hover {
          transform: translateY(-2px);
          box-shadow: 0 7px 18px rgba(99,102,241,.25);
        }

        .resume-page .analyze-button:disabled {
          opacity: .65;
          cursor: not-allowed;
          transform: none;
        }

        .resume-page .privacy-note {
          color: #94a3b8;
          font-size: 11px;
          line-height: 1.6;
          margin: 14px 0 0;
          text-align: center;
        }

        .resume-page .error-box {
          display: flex;
          gap: 9px;
          align-items: flex-start;
          background: #fef2f2;
          border: 1px solid #fecaca;
          color: #b91c1c;
          padding: 12px;
          border-radius: 10px;
          font-size: 12px;
          margin-top: 15px;
        }

        .resume-page .result-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 10px;
          margin-bottom: 20px;
          flex-wrap: wrap;
        }

        .resume-page .result-header h2 {
          font-size: 19px;
          color: #172554;
          margin: 5px 0 0;
        }

        .resume-page .eyebrow {
          color: #6366f1;
          font-size: 10px;
          font-weight: 800;
          letter-spacing: 1.5px;
        }

        .resume-page .file-badge {
          display: flex;
          align-items: center;
          gap: 7px;
          background: #eef2ff;
          color: #4f46e5;
          border-radius: 9px;
          padding: 8px 10px;
          font-size: 11px;
          max-width: 100%;
          overflow-wrap: anywhere;
        }

        .resume-page .score-card {
          background: linear-gradient(120deg, #f5f3ff, #eef2ff);
          border: 1px solid #e0e7ff;
          border-radius: 16px;
          padding: 22px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 15px;
          margin-bottom: 19px;
        }

        .resume-page .score-card h3 {
          color: #64748b;
          font-size: 12px;
          font-weight: 600;
          margin: 0 0 8px;
        }

        .resume-page .score-number {
          display: block;
          font-size: 37px;
          color: #4338ca;
          font-weight: 800;
          line-height: 1.2;
        }

        .resume-page .score-description {
          color: #94a3b8;
          font-size: 10px;
          display: block;
          margin-top: 6px;
          max-width: 200px;
          line-height: 1.5;
        }

        .resume-page .score-ring {
          width: 100px;
          height: 100px;
          border-radius: 50%;
          display: grid;
          place-items: center;
          background: conic-gradient(#6366f1 var(--score), #ddd6fe var(--score));
          flex-shrink: 0;
          position: relative;
        }

        .resume-page .score-ring::before {
          content: "";
          position: absolute;
          width: 78px;
          height: 78px;
          background: white;
          border-radius: 50%;
        }

        .resume-page .score-ring span {
          position: relative;
          z-index: 1;
          font-size: 17px;
          font-weight: 800;
          color: #4338ca;
        }

        .resume-page .metrics-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 10px;
          margin-bottom: 22px;
        }

        .resume-page .metric-card {
          border: 1px solid #eef2f7;
          border-radius: 12px;
          padding: 15px 8px;
          text-align: center;
          background: #fff;
        }

        .resume-page .metric-card strong {
          display: block;
          color: #172554;
          font-size: 23px;
          margin-bottom: 5px;
        }

        .resume-page .metric-card span {
          font-size: 10px;
          color: #94a3b8;
        }

        .resume-page .skill-group {
          margin-bottom: 20px;
        }

        .resume-page .skill-heading {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 10px;
          margin-bottom: 11px;
        }

        .resume-page .skill-heading h3 {
          font-size: 13px;
          color: #334155;
          margin: 0;
        }

        .resume-page .skill-count {
          font-size: 11px;
          background: #f1f5f9;
          color: #64748b;
          padding: 4px 9px;
          border-radius: 20px;
        }

        .resume-page .skill-chips {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
        }

        .resume-page .skill-chip {
          display: inline-flex;
          align-items: center;
          gap: 5px;
          padding: 7px 10px;
          border-radius: 8px;
          font-size: 11px;
          font-weight: 600;
          background: #f1f5f9;
          color: #475569;
        }

        .resume-page .skill-chip.good {
          background: #d1fae5;
          color: #047857;
        }

        .resume-page .skill-chip.missing {
          background: #fff7ed;
          color: #c2410c;
        }

        .resume-page .no-skills {
          color: #94a3b8;
          font-size: 12px;
        }

        .resume-page .analysis-note {
          display: flex;
          align-items: flex-start;
          gap: 9px;
          background: #fffbeb;
          border: 1px solid #fde68a;
          color: #92400e;
          border-radius: 11px;
          padding: 12px;
          font-size: 11px;
          line-height: 1.6;
          margin-top: 20px;
        }

        .resume-page .empty-result {
          min-height: 420px;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-direction: column;
          text-align: center;
          padding: 25px;
        }

        .resume-page .empty-icon {
          width: 76px;
          height: 76px;
          background: #eef2ff;
          color: #6366f1;
          border-radius: 22px;
          display: grid;
          place-items: center;
          margin-bottom: 19px;
        }

        .resume-page .empty-result h3 {
          color: #172554;
          font-size: 17px;
          margin: 0 0 9px;
        }

        .resume-page .empty-result p {
          max-width: 280px;
          font-size: 12px;
          line-height: 1.7;
          color: #94a3b8;
          margin: 0;
        }

        @media(max-width: 900px) {
          .resume-page .analyzer-layout {
            grid-template-columns: 1fr;
          }
        }

        @media(max-width: 600px) {
          .resume-page .resume-hero {
            padding: 22px;
          }

          .resume-page .resume-hero h1 {
            font-size: 23px;
          }

          .resume-page .hero-icon {
            width: 55px;
            height: 55px;
          }

          .resume-page .hero-icon svg {
            width: 27px;
          }

          .resume-page .analyzer-panel {
            padding: 17px;
          }

          .resume-page .score-number {
            font-size: 30px;
          }

          .resume-page .score-ring {
            width: 82px;
            height: 82px;
          }

          .resume-page .score-ring::before {
            width: 64px;
            height: 64px;
          }

          .resume-page .metrics-grid {
            gap: 6px;
          }

          .resume-page .metric-card strong {
            font-size: 19px;
          }
        }
      `}</style>

      {/* Header */}
      <div className="resume-hero">
        <div className="hero-content">
          <div className="hero-label">
            <Sparkles size={15} /> CAREERSYNC AI TOOLS
          </div>
          <h1>Resume Analyzer</h1>
          <p>
            Discover your strengths, identify skill gaps and improve your
            resume for your dream job.
          </p>
        </div>

        <div className="hero-icon">
          <Brain size={43} />
        </div>
      </div>

      <div className="analyzer-layout">
        {/* Upload Form */}
        <form className="analyzer-panel" onSubmit={submit}>
          <div className="panel-heading">
            <div className="heading-icon">
              <Sparkles size={21} />
            </div>
            <div>
              <h2>Analyze Your Resume</h2>
              <p>Upload your PDF and enter a target job description.</p>
            </div>
          </div>

          <label
            className={`upload-zone ${dragging ? "dragging" : ""}`}
            onDragOver={(e) => {
              e.preventDefault();
              setDragging(true);
            }}
            onDragLeave={() => setDragging(false)}
            onDrop={(e) => {
              e.preventDefault();
              setDragging(false);
              selectFile(e.dataTransfer.files?.[0]);
            }}
          >
            <UploadCloud size={36} />
            <strong>
              {file ? file.name : "Drop your resume here"}
            </strong>
            <span>
              {file
                ? "PDF selected successfully"
                : "or click to browse your files"}
            </span>
            <span>PDF only · Maximum file size 5 MB</span>

            <input
              type="file"
              accept="application/pdf,.pdf"
              onChange={(e) => selectFile(e.target.files?.[0])}
            />
          </label>

          {file && (
            <div className="selected-file">
              <FileText size={17} />
              <span>{file.name}</span>
            </div>
          )}

          <label className="form-label" htmlFor="job-description">
            Target Job Description
          </label>

          <textarea
            id="job-description"
            rows="7"
            value={jd}
            onChange={(e) => setJd(e.target.value)}
            placeholder="Paste the job description here. For example: React, JavaScript, Node.js, MongoDB..."
          />

          {error && (
            <div className="error-box">
              <XCircle size={17} />
              <span>{error}</span>
            </div>
          )}

          <button className="analyze-button" disabled={busy}>
            {busy ? (
              <>Analyzing your resume...</>
            ) : (
              <>
                Analyze Resume <Sparkles size={17} />
              </>
            )}
          </button>

          <p className="privacy-note">
            <AlertCircle size={12} style={{ verticalAlign: "middle" }} /> Your
            PDF is processed by the local analyzer and is not saved to the
            database.
          </p>
        </form>

        {/* Results */}
        <div className="analyzer-panel">
          {!result ? (
            <div className="empty-result">
              <div className="empty-icon">
                <FileText size={36} />
              </div>
              <h3>Your Analysis Starts Here</h3>
              <p>
                Upload your resume and optionally paste a job description.
                Your resume insights and skill comparison will appear here.
              </p>
            </div>
          ) : (
            <div>
              <div className="result-header">
                <div>
                  <span className="eyebrow">ANALYSIS COMPLETE</span>
                  <h2>Resume Insights</h2>
                </div>

                <span className="file-badge">
                  <FileText size={14} />
                  {result.file_name}
                </span>
              </div>

              {/* Match Score */}
              <div className="score-card">
                <div>
                  <h3>Job Description Skill Match</h3>
                  <strong className="score-number">
                    {percentage == null ? "N/A" : `${percentage}%`}
                  </strong>
                  <span className="score-description">
                    {percentage == null
                      ? "Add a job description to calculate your match."
                      : "Based on detected skills in the job description."}
                  </span>
                </div>

                <div
                  className="score-ring"
                  style={{ "--score": `${score}%` }}
                >
                  <span>{percentage == null ? "N/A" : `${percentage}%`}</span>
                </div>
              </div>

              {/* Metrics */}
              <div className="metrics-grid">
                <div className="metric-card">
                  <strong>{result.word_count}</strong>
                  <span>Words Extracted</span>
                </div>

                <div className="metric-card">
                  <strong>{result.resume_skills?.length || 0}</strong>
                  <span>Skills Found</span>
                </div>

                <div className="metric-card">
                  <strong>{result.matched_skills?.length || 0}</strong>
                  <span>Skills Matched</span>
                </div>
              </div>

              <SkillGroup
                title="Skills Found in Your Resume"
                items={result.resume_skills || []}
                kind="normal"
              />

              {jd.trim() && (
                <>
                  <SkillGroup
                    title="Matched Skills"
                    items={result.matched_skills || []}
                    kind="good"
                  />

                  <SkillGroup
                    title="Skills to Consider Developing"
                    items={result.missing_skills || []}
                    kind="missing"
                  />
                </>
              )}

              <div className="analysis-note">
                <AlertCircle size={17} />
                <span>
                  This is a keyword-based estimate, not an official ATS score.
                  Review the extracted text and skills for accuracy.
                </span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function SkillGroup({ title, items, kind }) {
  return (
    <div className="skill-group">
      <div className="skill-heading">
        <h3>{title}</h3>
        <span className="skill-count">{items.length}</span>
      </div>

      {items.length > 0 ? (
        <div className="skill-chips">
          {items.map((skill) => (
            <span className={`skill-chip ${kind}`} key={skill}>
              {kind === "good" && <CheckCircle2 size={13} />}
              {kind === "missing" && <Target size={13} />}
              {kind === "normal" && <TrendingUp size={13} />}
              {skill}
            </span>
          ))}
        </div>
      ) : (
        <p className="no-skills">No skills detected in this category.</p>
      )}
    </div>
  );
}
