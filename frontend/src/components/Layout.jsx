
import React from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import {
  BriefcaseBusiness,
  LayoutDashboard,
  FileSearch,
  LogOut,
  UserRound,
  Sparkles,
  ChevronRight
} from "lucide-react";
import { useAuth } from "../context/AuthContext";

export default function Layout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  function signOut() {
    logout();
    navigate("/login");
  }

  const navItems = [
    {
      path: "/dashboard",
      label: "Dashboard",
      icon: LayoutDashboard
    },
    {
      path: "/jobs",
      label: "Applications",
      icon: BriefcaseBusiness
    },
    {
      path: "/analyzer",
      label: "Resume Analyzer",
      icon: FileSearch
    }
  ];

  return (
    <div className="cs-layout">
      <style>{`
        .cs-layout {
          min-height: 100vh;
          display: flex;
          background: #f6f7fc;
          color: #1e293b;
          font-family: Inter, system-ui, sans-serif;
        }

        .cs-layout * {
          box-sizing: border-box;
        }

        /* Sidebar */
        .cs-sidebar {
          width: 265px;
          min-width: 265px;
          min-height: 100vh;
          padding: 25px 18px;
          background: linear-gradient(180deg, #17143b, #27205d 65%, #342477);
          color: white;
          display: flex;
          flex-direction: column;
          position: sticky;
          top: 0;
          height: 100vh;
          z-index: 10;
        }

        .cs-brand {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 5px 7px 32px;
        }

        .cs-brand-logo {
          width: 43px;
          height: 43px;
          border-radius: 13px;
          display: grid;
          place-items: center;
          background: linear-gradient(135deg, #a78bfa, #6366f1);
          box-shadow: 0 5px 18px rgba(129, 91, 255, .35);
          font-size: 24px;
          font-weight: 900;
          color: white;
        }

        .cs-brand-name {
          font-size: 18px;
          font-weight: 800;
          letter-spacing: -.5px;
        }

        .cs-brand-name span {
          color: #c4b5fd;
        }

        .cs-brand-tagline {
          color: #aaa6d1;
          font-size: 10px;
          margin-top: 4px;
          letter-spacing: .5px;
        }

        .cs-menu-label {
          color: #9994c4;
          font-size: 10px;
          font-weight: 800;
          letter-spacing: 1.8px;
          padding: 0 12px;
          margin: 12px 0 13px;
        }

        .cs-nav {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .cs-nav a {
          display: flex;
          align-items: center;
          gap: 13px;
          padding: 13px 14px;
          color: #c4c0df;
          text-decoration: none;
          font-size: 13px;
          font-weight: 600;
          border-radius: 11px;
          transition: all .2s ease;
          position: relative;
        }

        .cs-nav a:hover {
          background: rgba(255,255,255,.08);
          color: white;
          transform: translateX(3px);
        }

        .cs-nav a.active {
          color: white;
          background: linear-gradient(100deg, #6d5ce7, #8b5cf6);
          box-shadow: 0 5px 16px rgba(99, 70, 220, .3);
        }

        .cs-nav a.active::after {
          content: "";
          position: absolute;
          right: 0;
          width: 3px;
          height: 22px;
          background: #ddd6fe;
          border-radius: 5px 0 0 5px;
        }

        .cs-nav a svg {
          flex-shrink: 0;
        }

        .cs-sidebar-spacer {
          flex: 1;
        }

        .cs-sidebar-promo {
          padding: 15px;
          border: 1px solid rgba(196,181,253,.2);
          background: rgba(255,255,255,.07);
          border-radius: 14px;
          margin: 20px 0;
        }

        .cs-promo-icon {
          color: #c4b5fd;
          margin-bottom: 9px;
        }

        .cs-sidebar-promo strong {
          display: block;
          font-size: 12px;
          margin-bottom: 6px;
        }

        .cs-sidebar-promo p {
          font-size: 10px;
          line-height: 1.6;
          color: #c4c0df;
          margin: 0;
        }

        /* User profile */
        .cs-profile {
          border-top: 1px solid rgba(255,255,255,.13);
          padding-top: 18px;
        }

        .cs-user-info {
          display: flex;
          align-items: center;
          gap: 10px;
          min-width: 0;
          margin-bottom: 15px;
        }

        .cs-avatar {
          width: 39px;
          height: 39px;
          border-radius: 12px;
          display: grid;
          place-items: center;
          flex-shrink: 0;
          background: linear-gradient(135deg, #a78bfa, #6366f1);
          color: white;
        }

        .cs-user-details {
          min-width: 0;
          flex: 1;
        }

        .cs-user-details strong {
          display: block;
          font-size: 12px;
          color: white;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        .cs-user-details small {
          display: block;
          color: #aaa6d1;
          font-size: 10px;
          margin-top: 4px;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        .cs-logout {
          width: 100%;
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 9px;
          border: 1px solid rgba(255,255,255,.15);
          background: rgba(255,255,255,.06);
          color: #e0ddf5;
          padding: 11px;
          border-radius: 10px;
          font-size: 12px;
          font-weight: 600;
          cursor: pointer;
          transition: .2s;
        }

        .cs-logout:hover {
          background: rgba(239,68,68,.15);
          border-color: rgba(248,113,113,.4);
          color: #fecaca;
        }

        /* Main content */
        .cs-main {
          flex: 1;
          min-width: 0;
        }

        .cs-topbar {
          height: 75px;
          background: rgba(255,255,255,.92);
          border-bottom: 1px solid #eaecf3;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0 34px;
          position: sticky;
          top: 0;
          z-index: 5;
          backdrop-filter: blur(12px);
        }

        .cs-topbar-left h2 {
          font-size: 15px;
          color: #25204e;
          margin: 0 0 4px;
          font-weight: 750;
        }

        .cs-topbar-left p {
          font-size: 11px;
          color: #94a3b8;
          margin: 0;
        }

        .cs-topbar-right {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .cs-status {
          display: flex;
          align-items: center;
          gap: 7px;
          padding: 8px 12px;
          border-radius: 20px;
          background: #f0fdf4;
          color: #15803d;
          font-size: 10px;
          font-weight: 700;
        }

        .cs-status-dot {
          width: 7px;
          height: 7px;
          background: #22c55e;
          border-radius: 50%;
          box-shadow: 0 0 0 3px #dcfce7;
        }

        .cs-topbar-avatar {
          width: 36px;
          height: 36px;
          border-radius: 11px;
          display: grid;
          place-items: center;
          color: #6d28d9;
          background: #ede9fe;
        }

        .cs-content {
          max-width: 1600px;
          width: 100%;
          margin: 0 auto;
          padding: 30px 34px;
        }

        /* Responsive */
        @media(max-width: 900px) {
          .cs-sidebar {
            width: 225px;
            min-width: 225px;
            padding: 22px 13px;
          }

          .cs-content {
            padding: 24px 20px;
          }

          .cs-topbar {
            padding: 0 20px;
          }
        }

        @media(max-width: 650px) {
          .cs-layout {
            display: block;
          }

          .cs-sidebar {
            width: 100%;
            min-width: 0;
            min-height: auto;
            height: auto;
            position: relative;
            padding: 12px 15px;
          }

          .cs-brand {
            padding: 2px 3px 14px;
          }

          .cs-brand-logo {
            width: 37px;
            height: 37px;
            font-size: 21px;
          }

          .cs-brand-name {
            font-size: 16px;
          }

          .cs-brand-tagline,
          .cs-menu-label,
          .cs-sidebar-spacer,
          .cs-sidebar-promo,
          .cs-profile {
            display: none;
          }

          .cs-nav {
            flex-direction: row;
            gap: 5px;
            overflow-x: auto;
            padding-bottom: 3px;
          }

          .cs-nav a {
            justify-content: center;
            flex: 1;
            gap: 7px;
            padding: 11px 8px;
            font-size: 11px;
            white-space: nowrap;
          }

          .cs-nav a:hover {
            transform: none;
          }

          .cs-nav a.active::after {
            display: none;
          }

          .cs-topbar {
            height: 65px;
            padding: 0 16px;
          }

          .cs-topbar-left h2 {
            font-size: 13px;
          }

          .cs-topbar-left p {
            font-size: 10px;
          }

          .cs-status {
            padding: 7px 9px;
            font-size: 9px;
          }

          .cs-topbar-avatar {
            display: none;
          }

          .cs-content {
            padding: 19px 13px;
          }
        }

        @media(max-width: 380px) {
          .cs-nav a {
            font-size: 10px;
            gap: 5px;
            padding: 10px 5px;
          }

          .cs-nav a svg {
            width: 15px;
          }
        }
      `}</style>

      {/* Sidebar */}
      <aside className="cs-sidebar">

        <div className="cs-brand">
          <div className="cs-brand-logo">C</div>
          <div>
            <div className="cs-brand-name">
              CareerSync <span>AI</span>
            </div>
            <div className="cs-brand-tagline">
              TRACK. ANALYZE. PREPARE. GET HIRED.
            </div>
          </div>
        </div>

        <p className="cs-menu-label">MAIN MENU</p>

        <nav className="cs-nav">
          {navItems.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.path}
                to={item.path}
              >
                <Icon size={19} />
                <span>{item.label}</span>
                <ChevronRight
                  size={15}
                  style={{ marginLeft: "auto", opacity: .65 }}
                />
              </NavLink>
            );
          })}
        </nav>

        <div className="cs-sidebar-spacer" />

        <div className="cs-sidebar-promo">
          <div className="cs-promo-icon">
            <Sparkles size={21} />
          </div>
          <strong>Your career journey starts here!</strong>
          <p>
            Track applications, improve your resume and prepare for your next opportunity.
          </p>
        </div>

        <div className="cs-profile">
          <div className="cs-user-info">
            <div className="cs-avatar">
              <UserRound size={20} />
            </div>

            <div className="cs-user-details">
              <strong>{user?.name || "User"}</strong>
              <small>{user?.email || "Personal account"}</small>
            </div>
          </div>

          <button className="cs-logout" onClick={signOut}>
            <LogOut size={17} />
            Sign out
          </button>
        </div>
      </aside>

      {/* Main Area */}
      <main className="cs-main">

        <header className="cs-topbar">
          <div className="cs-topbar-left">
            <h2>CareerSync AI Workspace</h2>
            <p>Manage your career journey in one place</p>
          </div>

          <div className="cs-topbar-right">
            <div className="cs-status">
              <span className="cs-status-dot" />
              Workspace Active
            </div>

            <div className="cs-topbar-avatar">
              <UserRound size={19} />
            </div>
          </div>
        </header>

        <div className="cs-content">
          <Outlet />
        </div>

      </main>
    </div>
  );
}
