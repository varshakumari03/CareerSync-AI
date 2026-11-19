
import React, { useEffect, useState } from "react";
import {
  Plus,
  Search,
  Trash2,
  Pencil,
  X,
  BriefcaseBusiness,
  CalendarDays,
  Trophy,
  XCircle,
  Clock,
  MapPin,
  ExternalLink,
  Filter
} from "lucide-react";
import { api } from "../api";

const blank = {
  companyName: "",
  jobRole: "",
  jobLocation: "",
  applicationDate: new Date().toISOString().slice(0, 10),
  status: "Applied",
  jobDescription: "",
  jobUrl: ""
};

const statuses = ["Applied", "Interview", "Selected", "Rejected"];

export default function Jobs() {
  const [jobs, setJobs] = useState([]);
  const [form, setForm] = useState(blank);
  const [editing, setEditing] = useState(null);
  const [show, setShow] = useState(false);
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("All");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function load() {
    try {
      const { data } = await api.get("/jobs");
      setJobs(data.jobs);
      setError("");
    } catch {
      setError("Unable to load applications.");
    }
  }

  useEffect(() => {
    load();
  }, []);

  function openNew() {
    setEditing(null);
    setForm({ ...blank });
    setError("");
    setShow(true);
  }

  function openEdit(job) {
    setEditing(job._id);
    setForm({
      ...job,
      applicationDate: new Date(job.applicationDate)
        .toISOString()
        .slice(0, 10)
    });
    setError("");
    setShow(true);
  }

  async function save(e) {
    e.preventDefault();
    setBusy(true);
    setError("");

    try {
      if (editing) {
        await api.put(`/jobs/${editing}`, form);
      } else {
        await api.post("/jobs", form);
      }

      setShow(false);
      setForm({ ...blank });
      setEditing(null);
      await load();
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Could not save application."
      );
    } finally {
      setBusy(false);
    }
  }

  async function remove(id) {
    if (!window.confirm("Delete this application?")) return;

    try {
      await api.delete(`/jobs/${id}`);
      await load();
    } catch {
      setError("Could not delete application.");
    }
  }

  async function updateStatus(id, status) {
    try {
      await api.put(`/jobs/${id}`, { status });
      await load();
    } catch {
      setError("Could not update application status.");
    }
  }

  const filtered = jobs.filter((job) => {
    const matchesSearch =
      `${job.companyName} ${job.jobRole} ${job.status} ${job.jobLocation || ""}`
        .toLowerCase()
        .includes(query.toLowerCase());

    const matchesFilter =
      filter === "All" || job.status === filter;

    return matchesSearch && matchesFilter;
  });

  const stats = [
    {
      label: "Total Applications",
      value: jobs.length,
      icon: BriefcaseBusiness,
      color: "blue"
    },
    {
      label: "Applied",
      value: jobs.filter(j => j.status === "Applied").length,
      icon: Clock,
      color: "purple"
    },
    {
      label: "Interviews",
      value: jobs.filter(j => j.status === "Interview").length,
      icon: CalendarDays,
      color: "orange"
    },
    {
      label: "Selected",
      value: jobs.filter(j => j.status === "Selected").length,
      icon: Trophy,
      color: "green"
    },
    {
      label: "Rejected",
      value: jobs.filter(j => j.status === "Rejected").length,
      icon: XCircle,
      color: "red"
    }
  ];

  return (
    <div className="jobs-page">
      <style>{`
        .jobs-page {
          color: #1e293b;
          width: 100%;
          padding-bottom: 30px;
        }

        .jobs-page * {
          box-sizing: border-box;
        }

        .jobs-page .jobs-hero {
          background: linear-gradient(120deg, #172554, #4338ca, #7c3aed);
          border-radius: 20px;
          padding: 28px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 20px;
          color: white;
          margin-bottom: 25px;
        }

        .jobs-page .hero-label {
          font-size: 11px;
          color: #c7d2fe;
          letter-spacing: 2px;
          font-weight: 700;
          margin-bottom: 11px;
        }

        .jobs-page .jobs-hero h1 {
          color: white;
          font-size: 29px;
          margin: 0 0 8px;
        }

        .jobs-page .jobs-hero p {
          color: #dbeafe;
          font-size: 13px;
          margin: 0;
        }

        .jobs-page .add-job-btn {
          border: none;
          border-radius: 11px;
          padding: 13px 18px;
          background: white;
          color: #4338ca;
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 13px;
          font-weight: 700;
          cursor: pointer;
          white-space: nowrap;
          transition: .2s;
        }

        .jobs-page .add-job-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 7px 18px rgba(0,0,0,.15);
        }

        .jobs-page .stats-grid {
          display: grid;
          grid-template-columns: repeat(5, minmax(0, 1fr));
          gap: 13px;
          margin-bottom: 24px;
        }

        .jobs-page .stat-card {
          padding: 18px;
          border-radius: 15px;
          background: white;
          border: 1px solid #e8edf5;
          box-shadow: 0 3px 12px rgba(15,23,42,.025);
          transition: .2s;
        }

        .jobs-page .stat-card:hover {
          transform: translateY(-3px);
          box-shadow: 0 8px 20px rgba(15,23,42,.07);
        }

        .jobs-page .stat-icon {
          width: 38px;
          height: 38px;
          border-radius: 11px;
          display: grid;
          place-items: center;
          margin-bottom: 15px;
        }

        .jobs-page .blue { background: #e0e7ff; color: #4f46e5; }
        .jobs-page .purple { background: #f3e8ff; color: #9333ea; }
        .jobs-page .orange { background: #ffedd5; color: #ea580c; }
        .jobs-page .green { background: #d1fae5; color: #059669; }
        .jobs-page .red { background: #fee2e2; color: #dc2626; }

        .jobs-page .stat-card span {
          display: block;
          font-size: 11px;
          color: #64748b;
          font-weight: 600;
          margin-bottom: 6px;
        }

        .jobs-page .stat-card strong {
          font-size: 26px;
          color: #172554;
        }

        .jobs-page .jobs-toolbar {
          background: white;
          border: 1px solid #e8edf5;
          border-radius: 15px;
          padding: 18px;
          margin-bottom: 17px;
        }

        .jobs-page .toolbar-top {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 15px;
          margin-bottom: 17px;
        }

        .jobs-page .toolbar-top h2 {
          font-size: 16px;
          color: #172554;
          margin: 0 0 5px;
        }

        .jobs-page .toolbar-top p {
          color: #94a3b8;
          font-size: 11px;
          margin: 0;
        }

        .jobs-page .search-box {
          display: flex;
          align-items: center;
          gap: 10px;
          border: 1px solid #e2e8f0;
          border-radius: 10px;
          padding: 0 13px;
          height: 43px;
          max-width: 390px;
          width: 100%;
          color: #94a3b8;
          background: #fff;
        }

        .jobs-page .search-box:focus-within {
          border-color: #818cf8;
          box-shadow: 0 0 0 3px #e0e7ff;
        }

        .jobs-page .search-box input {
          width: 100%;
          border: none;
          outline: none;
          font-size: 12px;
          color: #334155;
          background: transparent;
        }

        .jobs-page .filter-row {
          display: flex;
          gap: 8px;
          flex-wrap: wrap;
        }

        .jobs-page .filter-btn {
          border: 1px solid #e2e8f0;
          background: white;
          color: #64748b;
          padding: 8px 13px;
          border-radius: 9px;
          font-size: 11px;
          font-weight: 650;
          cursor: pointer;
          transition: .2s;
        }

        .jobs-page .filter-btn:hover {
          border-color: #a5b4fc;
          color: #4f46e5;
        }

        .jobs-page .filter-btn.active {
          background: #eef2ff;
          color: #4338ca;
          border-color: #c7d2fe;
        }

        .jobs-page .table-panel {
          background: white;
          border: 1px solid #e8edf5;
          border-radius: 16px;
          overflow: hidden;
          box-shadow: 0 3px 12px rgba(15,23,42,.025);
        }

        .jobs-page .table-title {
          padding: 20px 22px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          border-bottom: 1px solid #f1f5f9;
        }

        .jobs-page .table-title h2 {
          color: #172554;
          font-size: 16px;
          margin: 0 0 5px;
        }

        .jobs-page .table-title p {
          color: #94a3b8;
          font-size: 11px;
          margin: 0;
        }

        .jobs-page .count-badge {
          padding: 7px 11px;
          border-radius: 20px;
          background: #eef2ff;
          color: #4338ca;
          font-size: 11px;
          font-weight: 700;
        }

        .jobs-page .table-wrap {
          overflow-x: auto;
          width: 100%;
        }

        .jobs-page table {
          width: 100%;
          min-width: 700px;
          border-collapse: collapse;
          text-align: left;
        }

        .jobs-page th {
          padding: 14px 17px;
          background: #f8fafc;
          color: #64748b;
          font-size: 10px;
          text-transform: uppercase;
          letter-spacing: .6px;
        }

        .jobs-page td {
          padding: 16px 17px;
          border-bottom: 1px solid #f1f5f9;
          color: #475569;
          font-size: 12px;
        }

        .jobs-page tbody tr:hover {
          background: #fafbff;
        }

        .jobs-page tbody tr:last-child td {
          border-bottom: none;
        }

        .jobs-page .company-name {
          font-weight: 750;
          color: #172554;
          font-size: 13px;
          display: block;
          margin-bottom: 5px;
        }

        .jobs-page .job-role {
          color: #94a3b8;
          font-size: 11px;
          display: block;
        }

        .jobs-page .location-cell {
          display: flex;
          align-items: center;
          gap: 5px;
        }

        .jobs-page .status-select {
          border: none;
          outline: none;
          border-radius: 20px;
          padding: 7px 10px;
          font-size: 11px;
          font-weight: 700;
          cursor: pointer;
        }

        .jobs-page .status-select.applied {
          background: #e0e7ff;
          color: #4338ca;
        }

        .jobs-page .status-select.interview {
          background: #f3e8ff;
          color: #9333ea;
        }

        .jobs-page .status-select.selected {
          background: #d1fae5;
          color: #047857;
        }

        .jobs-page .status-select.rejected {
          background: #ffedd5;
          color: #c2410c;
        }

        .jobs-page .actions {
          display: flex;
          gap: 7px;
        }

        .jobs-page .icon-btn {
          width: 32px;
          height: 32px;
          display: grid;
          place-items: center;
          border: 1px solid #e2e8f0;
          background: white;
          color: #64748b;
          border-radius: 8px;
          cursor: pointer;
          transition: .2s;
        }

        .jobs-page .icon-btn:hover {
          background: #eef2ff;
          color: #4f46e5;
          border-color: #c7d2fe;
        }

        .jobs-page .icon-btn.delete:hover {
          background: #fef2f2;
          color: #dc2626;
          border-color: #fecaca;
        }

        .jobs-page .empty-state {
          text-align: center;
          padding: 55px 20px;
          color: #94a3b8;
        }

        .jobs-page .empty-state h3 {
          color: #172554;
          font-size: 17px;
          margin: 13px 0 7px;
        }

        .jobs-page .empty-state p {
          font-size: 12px;
        }

        .jobs-page .error-message {
          padding: 12px 15px;
          background: #fef2f2;
          border: 1px solid #fecaca;
          color: #b91c1c;
          border-radius: 10px;
          font-size: 12px;
          margin-bottom: 15px;
        }

        .jobs-page .modal-backdrop {
          position: fixed;
          inset: 0;
          z-index: 1000;
          background: rgba(15,23,42,.62);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 18px;
          overflow-y: auto;
        }

        .jobs-page .modal {
          width: 100%;
          max-width: 650px;
          max-height: 92vh;
          overflow-y: auto;
          background: white;
          border-radius: 19px;
          padding: 25px;
          box-shadow: 0 20px 60px rgba(0,0,0,.2);
        }

        .jobs-page .modal-head {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          gap: 15px;
          margin-bottom: 23px;
        }

        .jobs-page .modal-head h2 {
          color: #172554;
          font-size: 20px;
          margin: 0 0 6px;
        }

        .jobs-page .modal-head p {
          color: #94a3b8;
          font-size: 12px;
          margin: 0;
        }

        .jobs-page .form-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 17px;
        }

        .jobs-page .form-grid label {
          display: flex;
          flex-direction: column;
          gap: 8px;
          color: #475569;
          font-size: 12px;
          font-weight: 650;
        }

        .jobs-page .form-grid input,
        .jobs-page .form-grid select,
        .jobs-page .form-grid textarea {
          width: 100%;
          padding: 11px 12px;
          border: 1px solid #e2e8f0;
          border-radius: 9px;
          outline: none;
          font-family: inherit;
          font-size: 12px;
          color: #334155;
          background: white;
        }

        .jobs-page .form-grid input:focus,
        .jobs-page .form-grid select:focus,
        .jobs-page .form-grid textarea:focus {
          border-color: #818cf8;
          box-shadow: 0 0 0 3px #e0e7ff;
        }

        .jobs-page .form-grid textarea {
          resize: vertical;
        }

        .jobs-page .span-two {
          grid-column: span 2;
        }

        .jobs-page .modal-actions {
          display: flex;
          justify-content: flex-end;
          gap: 10px;
          margin-top: 23px;
        }

        .jobs-page .modal-actions button {
          padding: 11px 17px;
          border-radius: 9px;
          font-size: 12px;
          font-weight: 700;
          cursor: pointer;
          border: none;
        }

        .jobs-page .cancel-btn {
          background: #f1f5f9;
          color: #475569;
        }

        .jobs-page .save-btn {
          background: linear-gradient(100deg, #4f46e5, #7c3aed);
          color: white;
        }

        .jobs-page .save-btn:disabled {
          opacity: .6;
          cursor: not-allowed;
        }

        @media(max-width: 1050px) {
          .jobs-page .stats-grid {
            grid-template-columns: repeat(3, 1fr);
          }
        }

        @media(max-width: 650px) {
          .jobs-page .stats-grid {
            grid-template-columns: repeat(2, 1fr);
          }

          .jobs-page .jobs-hero {
            padding: 22px;
            flex-direction: column;
            align-items: flex-start;
          }

          .jobs-page .jobs-hero h1 {
            font-size: 24px;
          }

          .jobs-page .toolbar-top {
            flex-direction: column;
            align-items: flex-start;
          }

          .jobs-page .search-box {
            max-width: none;
          }

          .jobs-page .form-grid {
            grid-template-columns: 1fr;
          }

          .jobs-page .span-two {
            grid-column: span 1;
          }

          .jobs-page .modal {
            padding: 19px;
          }
        }
      `}</style>

      {/* Hero */}
      <div className="jobs-hero">
        <div>
          <div className="hero-label">CAREERSYNC AI · YOUR CAREER JOURNEY</div>
          <h1>My Applications</h1>
          <p>Organize opportunities and stay on top of your job search.</p>
        </div>

        <button className="add-job-btn" onClick={openNew}>
          <Plus size={18} /> Add Application
        </button>
      </div>

      {error && !show && (
        <div className="error-message">{error}</div>
      )}

      {/* Statistics */}
      <div className="stats-grid">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div className="stat-card" key={stat.label}>
              <div className={`stat-icon ${stat.color}`}>
                <Icon size={19} />
              </div>
              <span>{stat.label}</span>
              <strong>{stat.value}</strong>
            </div>
          );
        })}
      </div>

      {/* Search and Filters */}
      <div className="jobs-toolbar">
        <div className="toolbar-top">
          <div>
            <h2>Manage Applications</h2>
            <p>Search, filter and update your job opportunities.</p>
          </div>

          <div className="search-box">
            <Search size={17} />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search company, role or location..."
            />
          </div>
        </div>

        <div className="filter-row">
          <button
            className={`filter-btn ${filter === "All" ? "active" : ""}`}
            onClick={() => setFilter("All")}
          >
            <Filter size={12} style={{ verticalAlign: "middle" }} /> All
          </button>

          {statuses.map((status) => (
            <button
              key={status}
              className={`filter-btn ${filter === status ? "active" : ""}`}
              onClick={() => setFilter(status)}
            >
              {status}
            </button>
          ))}
        </div>
      </div>

      {/* Applications Table */}
      <div className="table-panel">
        <div className="table-title">
          <div>
            <h2>All Applications</h2>
            <p>Your complete job application history.</p>
          </div>
          <span className="count-badge">
            {filtered.length} Results
          </span>
        </div>

        {filtered.length > 0 ? (
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Company / Role</th>
                  <th>Location</th>
                  <th>Date Applied</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {filtered.map((job) => (
                  <tr key={job._id}>
                    <td>
                      <span className="company-name">
                        {job.companyName}
                      </span>
                      <span className="job-role">{job.jobRole}</span>
                    </td>

                    <td>
                      <span className="location-cell">
                        <MapPin size={13} />
                        {job.jobLocation || "Not specified"}
                      </span>
                    </td>

                    <td>
                      {new Date(job.applicationDate).toLocaleDateString()}
                    </td>

                    <td>
                      <select
                        className={`status-select ${job.status.toLowerCase()}`}
                        value={job.status}
                        onChange={(e) =>
                          updateStatus(job._id, e.target.value)
                        }
                      >
                        {statuses.map((status) => (
                          <option key={status}>{status}</option>
                        ))}
                      </select>
                    </td>

                    <td>
                      <div className="actions">
                        {job.jobUrl && (
                          <button
                            className="icon-btn"
                            title="Open job"
                            onClick={() =>
                              window.open(job.jobUrl, "_blank", "noopener,noreferrer")
                            }
                          >
                            <ExternalLink size={15} />
                          </button>
                        )}

                        <button
                          className="icon-btn"
                          title="Edit"
                          onClick={() => openEdit(job)}
                        >
                          <Pencil size={15} />
                        </button>

                        <button
                          className="icon-btn delete"
                          title="Delete"
                          onClick={() => remove(job._id)}
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="empty-state">
            <Search size={32} />
            <h3>No matching applications</h3>
            <p>Try another search or add a new application.</p>
          </div>
        )}
      </div>

      {/* Add / Edit Modal */}
      {show && (
        <div
          className="modal-backdrop"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) setShow(false);
          }}
        >
          <form className="modal" onSubmit={save}>
            <div className="modal-head">
              <div>
                <h2>
                  {editing ? "Edit Application" : "Add New Application"}
                </h2>
                <p>Enter the details of your job opportunity.</p>
              </div>

              <button
                type="button"
                className="icon-btn"
                onClick={() => setShow(false)}
              >
                <X size={19} />
              </button>
            </div>

            <div className="form-grid">
              <label>
                Company Name *
                <input
                  required
                  value={form.companyName}
                  onChange={(e) =>
                    setForm({ ...form, companyName: e.target.value })
                  }
                  placeholder="e.g. Infosys"
                />
              </label>

              <label>
                Job Role *
                <input
                  required
                  value={form.jobRole}
                  onChange={(e) =>
                    setForm({ ...form, jobRole: e.target.value })
                  }
                  placeholder="e.g. System Engineer"
                />
              </label>

              <label>
                Location
                <input
                  value={form.jobLocation}
                  onChange={(e) =>
                    setForm({ ...form, jobLocation: e.target.value })
                  }
                  placeholder="e.g. Bengaluru"
                />
              </label>

              <label>
                Application Date
                <input
                  type="date"
                  value={form.applicationDate}
                  onChange={(e) =>
                    setForm({ ...form, applicationDate: e.target.value })
                  }
                />
              </label>

              <label>
                Application Status
                <select
                  value={form.status}
                  onChange={(e) =>
                    setForm({ ...form, status: e.target.value })
                  }
                >
                  {statuses.map((status) => (
                    <option key={status}>{status}</option>
                  ))}
                </select>
              </label>

              <label>
                Job URL
                <input
                  type="url"
                  value={form.jobUrl}
                  onChange={(e) =>
                    setForm({ ...form, jobUrl: e.target.value })
                  }
                  placeholder="https://..."
                />
              </label>

              <label className="span-two">
                Job Description
                <textarea
                  rows="4"
                  value={form.jobDescription}
                  onChange={(e) =>
                    setForm({ ...form, jobDescription: e.target.value })
                  }
                  placeholder="Paste job requirements (optional)"
                />
              </label>
            </div>

            {error && (
              <div className="error-message">{error}</div>
            )}

            <div className="modal-actions">
              <button
                type="button"
                className="cancel-btn"
                onClick={() => setShow(false)}
              >
                Cancel
              </button>

              <button
                className="save-btn"
                disabled={busy}
              >
                {busy
                  ? "Saving..."
                  : editing
                    ? "Save Changes"
                    : "Add Application"}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
