
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  BriefcaseBusiness,
  CalendarCheck,
  Trophy,
  XCircle,
  ArrowUpRight,
  Plus,
  TrendingUp,
  Target,
  Clock,
  Sparkles
} from "lucide-react";
import { api } from "../api";

export default function Dashboard() {
  const [stats, setStats] = useState({
    total: 0,
    Applied: 0,
    Interview: 0,
    Selected: 0,
    Rejected: 0
  });

  const [jobs, setJobs] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    Promise.all([
      api.get("/jobs/stats/summary"),
      api.get("/jobs")
    ])
      .then(([s, j]) => {
        setStats(s.data);
        setJobs(j.data.jobs.slice(0, 5));
      })
      .catch(() => setError("Could not load dashboard data."));
  }, []);

  const cards = [
    {
      label: "Total Applications",
      value: stats.total,
      icon: BriefcaseBusiness,
      color: "blue",
      note: "All tracked applications"
    },
    {
      label: "Interviews",
      value: stats.Interview,
      icon: CalendarCheck,
      color: "purple",
      note: "Interview opportunities"
    },
    {
      label: "Selected",
      value: stats.Selected,
      icon: Trophy,
      color: "green",
      note: "Successful applications"
    },
    {
      label: "Rejected",
      value: stats.Rejected,
      icon: XCircle,
      color: "orange",
      note: "Unsuccessful applications"
    }
  ];

  const pipeline = [
    { label: "Applied", value: stats.Applied, color: "#6366f1" },
    { label: "Interview", value: stats.Interview, color: "#a78bfa" },
    { label: "Selected", value: stats.Selected, color: "#10b981" },
    { label: "Rejected", value: stats.Rejected, color: "#f97316" }
  ];

  return (
    <div className="cp-dashboard">
      <style>{`
        .cp-dashboard {
          color: #1e293b;
          width: 100%;
          padding-bottom: 30px;
        }

        .cp-dashboard * {
          box-sizing: border-box;
        }

        .cp-dashboard .welcome-banner {
          background: linear-gradient(120deg, #172554, #4338ca, #6d28d9);
          border-radius: 20px;
          padding: 30px;
          color: white;
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 20px;
          margin-bottom: 28px;
          position: relative;
          overflow: hidden;
        }

        .cp-dashboard .welcome-banner::after {
          content: "";
          position: absolute;
          width: 230px;
          height: 230px;
          border: 35px solid rgba(255,255,255,.08);
          border-radius: 50%;
          right: 80px;
          top: -120px;
        }

        .cp-dashboard .welcome-content {
          position: relative;
          z-index: 1;
        }

        .cp-dashboard .welcome-label {
          font-size: 12px;
          letter-spacing: 2px;
          font-weight: 700;
          color: #c7d2fe;
          margin-bottom: 12px;
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .cp-dashboard .welcome-banner h1 {
          font-size: 30px;
          margin: 0 0 10px;
          color: white;
          font-weight: 750;
        }

        .cp-dashboard .welcome-banner p {
          color: #dbeafe;
          margin: 0;
          font-size: 14px;
        }

        .cp-dashboard .add-btn {
          display: inline-flex;
          align-items: center;
          gap: 9px;
          background: white;
          color: #4338ca;
          text-decoration: none;
          padding: 13px 19px;
          border-radius: 11px;
          font-weight: 700;
          font-size: 14px;
          position: relative;
          z-index: 2;
          white-space: nowrap;
          transition: .2s;
        }

        .cp-dashboard .add-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 20px rgba(0,0,0,.18);
        }

        .cp-dashboard .stats-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 18px;
          margin-bottom: 28px;
        }

        .cp-dashboard .stat-card {
          background: white;
          border: 1px solid #e8edf5;
          border-radius: 16px;
          padding: 21px;
          transition: .2s;
          box-shadow: 0 3px 12px rgba(15,23,42,.025);
        }

        .cp-dashboard .stat-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 10px 25px rgba(15,23,42,.08);
        }

        .cp-dashboard .stat-top {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 18px;
        }

        .cp-dashboard .stat-icon {
          width: 43px;
          height: 43px;
          display: grid;
          place-items: center;
          border-radius: 12px;
        }

        .cp-dashboard .blue { background: #e0e7ff; color: #4f46e5; }
        .cp-dashboard .purple { background: #f3e8ff; color: #9333ea; }
        .cp-dashboard .green { background: #d1fae5; color: #059669; }
        .cp-dashboard .orange { background: #ffedd5; color: #ea580c; }

        .cp-dashboard .stat-card h3 {
          font-size: 13px;
          color: #64748b;
          font-weight: 600;
          margin: 0 0 8px;
        }

        .cp-dashboard .stat-card strong {
          font-size: 30px;
          color: #172554;
          font-weight: 750;
        }

        .cp-dashboard .stat-note {
          display: block;
          font-size: 11px;
          color: #94a3b8;
          margin-top: 8px;
        }

        .cp-dashboard .dashboard-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 20px;
          margin-bottom: 28px;
        }

        .cp-dashboard .panel {
          background: white;
          border: 1px solid #e8edf5;
          border-radius: 17px;
          padding: 23px;
          box-shadow: 0 3px 12px rgba(15,23,42,.025);
          min-width: 0;
        }

        .cp-dashboard .panel-heading {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 10px;
          margin-bottom: 23px;
        }

        .cp-dashboard .panel-heading h2 {
          font-size: 17px;
          color: #172554;
          margin: 0 0 5px;
        }

        .cp-dashboard .panel-heading p {
          color: #94a3b8;
          font-size: 12px;
          margin: 0;
        }

        .cp-dashboard .pipeline-item {
          margin-bottom: 20px;
        }

        .cp-dashboard .pipeline-label {
          display: flex;
          justify-content: space-between;
          font-size: 13px;
          margin-bottom: 9px;
          color: #475569;
          font-weight: 600;
        }

        .cp-dashboard .pipeline-track {
          height: 9px;
          background: #f1f5f9;
          border-radius: 20px;
          overflow: hidden;
        }

        .cp-dashboard .pipeline-fill {
          height: 100%;
          border-radius: 20px;
          transition: width .4s ease;
        }

        .cp-dashboard .quick-actions {
          display: grid;
          gap: 12px;
        }

        .cp-dashboard .action-link {
          display: flex;
          align-items: center;
          gap: 13px;
          padding: 14px;
          background: #f8fafc;
          border: 1px solid #eef2f7;
          border-radius: 12px;
          text-decoration: none;
          transition: .2s;
        }

        .cp-dashboard .action-link:hover {
          background: #eef2ff;
          border-color: #c7d2fe;
          transform: translateX(3px);
        }

        .cp-dashboard .action-icon {
          width: 39px;
          height: 39px;
          display: grid;
          place-items: center;
          background: #e0e7ff;
          color: #4f46e5;
          border-radius: 10px;
          flex-shrink: 0;
        }

        .cp-dashboard .action-text strong {
          display: block;
          font-size: 13px;
          color: #1e293b;
          margin-bottom: 4px;
        }

        .cp-dashboard .action-text span {
          font-size: 11px;
          color: #94a3b8;
        }

        .cp-dashboard .action-arrow {
          margin-left: auto;
          color: #94a3b8;
        }

        .cp-dashboard .recent-panel {
          padding: 23px;
          background: white;
          border: 1px solid #e8edf5;
          border-radius: 17px;
          box-shadow: 0 3px 12px rgba(15,23,42,.025);
        }

        .cp-dashboard .view-all {
          display: inline-flex;
          align-items: center;
          gap: 5px;
          color: #4f46e5;
          text-decoration: none;
          font-size: 13px;
          font-weight: 650;
        }

        .cp-dashboard .table-wrap {
          width: 100%;
          overflow-x: auto;
        }

        .cp-dashboard table {
          width: 100%;
          border-collapse: collapse;
          min-width: 550px;
          text-align: left;
        }

        .cp-dashboard th {
          padding: 13px 12px;
          background: #f8fafc;
          color: #64748b;
          font-size: 11px;
          text-transform: uppercase;
          letter-spacing: .6px;
          font-weight: 700;
        }

        .cp-dashboard td {
          padding: 16px 12px;
          border-bottom: 1px solid #f1f5f9;
          font-size: 13px;
          color: #475569;
        }

        .cp-dashboard tbody tr:last-child td {
          border-bottom: none;
        }

        .cp-dashboard .company-name {
          color: #172554;
          font-weight: 700;
        }

        .cp-dashboard .status-pill {
          display: inline-block;
          padding: 6px 11px;
          border-radius: 20px;
          font-size: 11px;
          font-weight: 700;
          background: #f1f5f9;
          color: #475569;
        }

        .cp-dashboard .status-applied { background: #e0e7ff; color: #4338ca; }
        .cp-dashboard .status-interview { background: #f3e8ff; color: #9333ea; }
        .cp-dashboard .status-selected { background: #d1fae5; color: #047857; }
        .cp-dashboard .status-rejected { background: #ffedd5; color: #c2410c; }

        .cp-dashboard .empty-state {
          text-align: center;
          padding: 45px 15px;
          color: #64748b;
        }

        .cp-dashboard .empty-state h3 {
          color: #172554;
          margin: 12px 0 6px;
        }

        .cp-dashboard .empty-state p {
          font-size: 13px;
          margin-bottom: 20px;
        }

        .cp-dashboard .error-message {
          padding: 13px 16px;
          margin-bottom: 20px;
          border-radius: 10px;
          background: #fef2f2;
          color: #b91c1c;
          font-size: 13px;
        }

        @media (max-width: 1000px) {
          .cp-dashboard .stats-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 700px) {
          .cp-dashboard .dashboard-grid {
            grid-template-columns: 1fr;
          }

          .cp-dashboard .welcome-banner {
            padding: 24px;
            flex-direction: column;
            align-items: flex-start;
          }

          .cp-dashboard .welcome-banner h1 {
            font-size: 25px;
          }
        }

        @media (max-width: 430px) {
          .cp-dashboard .stats-grid {
            gap: 10px;
          }

          .cp-dashboard .stat-card {
            padding: 15px;
          }

          .cp-dashboard .stat-card strong {
            font-size: 25px;
          }

          .cp-dashboard .panel,
          .cp-dashboard .recent-panel {
            padding: 16px;
          }
        }
      `}</style>

      {/* Welcome Banner */}
      <div className="welcome-banner">
        <div className="welcome-content">
          <div className="welcome-label">
            <Sparkles size={15} /> CAREERSYNC AI OVERVIEW
          </div>
          <h1>Welcome to your Dashboard!</h1>
          <p>Track your applications, monitor progress and move closer to your dream job.</p>
        </div>

        <Link to="/jobs" className="add-btn">
          <Plus size={18} /> Add Application
        </Link>
      </div>

      {error && <div className="error-message">{error}</div>}

      {/* Statistics */}
      <div className="stats-grid">
        {cards.map((card) => {
          const Icon = card.icon;

          return (
            <div className="stat-card" key={card.label}>
              <div className="stat-top">
                <div className={`stat-icon ${card.color}`}>
                  <Icon size={21} />
                </div>
                <TrendingUp size={17} color="#94a3b8" />
              </div>

              <h3>{card.label}</h3>
              <strong>{card.value}</strong>
              <span className="stat-note">{card.note}</span>
            </div>
          );
        })}
      </div>

      {/* Pipeline and Quick Actions */}
      <div className="dashboard-grid">
        <div className="panel">
          <div className="panel-heading">
            <div>
              <h2>Application Pipeline</h2>
              <p>Track your hiring journey</p>
            </div>
            <Target size={21} color="#6366f1" />
          </div>

          {pipeline.map((item) => {
            const percentage = stats.total
              ? (item.value / stats.total) * 100
              : 0;

            return (
              <div className="pipeline-item" key={item.label}>
                <div className="pipeline-label">
                  <span>{item.label}</span>
                  <span>{item.value}</span>
                </div>

                <div className="pipeline-track">
                  <div
                    className="pipeline-fill"
                    style={{
                      width: `${percentage}%`,
                      background: item.color
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>

        <div className="panel">
          <div className="panel-heading">
            <div>
              <h2>Quick Actions</h2>
              <p>Manage your career activities</p>
            </div>
            <Clock size={21} color="#6366f1" />
          </div>

          <div className="quick-actions">
            <Link to="/jobs" className="action-link">
              <div className="action-icon">
                <Plus size={19} />
              </div>
              <div className="action-text">
                <strong>Add New Application</strong>
                <span>Track a new job opportunity</span>
              </div>
              <ArrowUpRight className="action-arrow" size={18} />
            </Link>

            <Link to="/jobs" className="action-link">
              <div className="action-icon">
                <BriefcaseBusiness size={19} />
              </div>
              <div className="action-text">
                <strong>Manage Applications</strong>
                <span>View and update your applications</span>
              </div>
              <ArrowUpRight className="action-arrow" size={18} />
            </Link>

            <Link to="/resume" className="action-link">
              <div className="action-icon">
                <Trophy size={19} />
              </div>
              <div className="action-text">
                <strong>Resume Analyzer</strong>
                <span>Check your resume and skills</span>
              </div>
              <ArrowUpRight className="action-arrow" size={18} />
            </Link>
          </div>
        </div>
      </div>

      {/* Recent Applications */}
      <div className="recent-panel">
        <div className="panel-heading">
          <div>
            <h2>Recent Applications</h2>
            <p>Your latest tracked opportunities</p>
          </div>

          <Link to="/jobs" className="view-all">
            View All <ArrowUpRight size={16} />
          </Link>
        </div>

        {jobs.length > 0 ? (
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Company</th>
                  <th>Job Role</th>
                  <th>Date Applied</th>
                  <th>Status</th>
                </tr>
              </thead>

              <tbody>
                {jobs.map((job) => (
                  <tr key={job._id}>
                    <td className="company-name">{job.companyName}</td>
                    <td>{job.jobRole}</td>
                    <td>
                      {new Date(job.applicationDate).toLocaleDateString()}
                    </td>
                    <td>
                      <span
                        className={`status-pill status-${job.status.toLowerCase()}`}
                      >
                        {job.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="empty-state">
            <BriefcaseBusiness size={35} />
            <h3>No applications yet</h3>
            <p>Add your first opportunity to start tracking your progress.</p>
            <Link to="/jobs" className="add-btn">
              <Plus size={17} /> Add First Application
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
