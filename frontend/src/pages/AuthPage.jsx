
import React, { useState } from "react";
import { useNavigate, Link, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import {
  BriefcaseBusiness,
  Mail,
  Lock,
  User,
  ArrowRight,
  Sparkles,
  CheckCircle2,
} from "lucide-react";

export default function AuthPage({ mode }) {
  const isRegister = mode === "register";

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const { login, register } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  async function submit(e) {
    e.preventDefault();
    setError("");
    setBusy(true);

    try {
      if (isRegister) {
        await register(name, email, password);
      } else {
        await login(email, password);
      }

      navigate(location.state?.from || "/dashboard");
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Could not connect. Check that the backend is running."
      );
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="cp-auth">
      <style>{`
        * {
          box-sizing: border-box;
        }

        .cp-auth {
          min-height: 100vh;
          display: flex;
          background: #f8f7ff;
          font-family: Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
          color: #211b3c;
        }

        .cp-auth-left {
          width: 52%;
          min-height: 100vh;
          padding: 42px 7%;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          color: white;
          position: relative;
          overflow: hidden;
          background: linear-gradient(145deg, #211044 0%, #5126a5 55%, #8656e8 100%);
        }

        .cp-auth-left::before,
        .cp-auth-left::after {
          content: "";
          position: absolute;
          border-radius: 50%;
          pointer-events: none;
        }

        .cp-auth-left::before {
          width: 450px;
          height: 450px;
          right: -160px;
          top: -120px;
          border: 1px solid rgba(255,255,255,.16);
          box-shadow: 0 0 0 45px rgba(255,255,255,.035),
                      0 0 0 90px rgba(255,255,255,.025);
        }

        .cp-auth-left::after {
          width: 300px;
          height: 300px;
          left: -130px;
          bottom: -100px;
          background: rgba(255,255,255,.07);
          filter: blur(2px);
        }

        .cp-brand {
          display: flex;
          align-items: center;
          gap: 12px;
          font-size: 23px;
          font-weight: 800;
          letter-spacing: -.7px;
          position: relative;
          z-index: 1;
        }

        .cp-brand-icon {
          width: 43px;
          height: 43px;
          display: grid;
          place-items: center;
          background: white;
          color: #6033b5;
          border-radius: 13px;
          font-size: 24px;
          font-weight: 900;
          box-shadow: 0 8px 25px rgba(0,0,0,.15);
        }

        .cp-hero {
          max-width: 570px;
          position: relative;
          z-index: 1;
          margin: 55px 0;
        }

        .cp-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: rgba(255,255,255,.13);
          border: 1px solid rgba(255,255,255,.2);
          padding: 9px 15px;
          border-radius: 30px;
          font-size: 11px;
          font-weight: 800;
          letter-spacing: 1.5px;
        }

        .cp-hero h1 {
          font-size: clamp(38px, 4.4vw, 59px);
          line-height: 1.12;
          letter-spacing: -2px;
          margin: 27px 0 20px;
          font-weight: 850;
        }

        .cp-hero h1 span {
          color: #d8c5ff;
        }

        .cp-hero p {
          color: rgba(255,255,255,.78);
          font-size: 16px;
          line-height: 1.8;
          max-width: 460px;
          margin: 0;
        }

        .cp-benefits {
          display: grid;
          gap: 17px;
          margin-top: 38px;
        }

        .cp-benefit {
          display: flex;
          align-items: center;
          gap: 12px;
          color: rgba(255,255,255,.93);
          font-size: 14px;
          font-weight: 600;
        }

        .cp-benefit svg {
          color: #c9ffdf;
          flex-shrink: 0;
        }

        .cp-left-footer {
          color: rgba(255,255,255,.65);
          font-size: 12px;
          position: relative;
          z-index: 1;
        }

        .cp-auth-right {
          flex: 1;
          min-width: 0;
          display: flex;
          justify-content: center;
          align-items: center;
          padding: 45px 35px;
        }

        .cp-auth-card {
          width: 100%;
          max-width: 440px;
          background: white;
          border: 1px solid #eee9fa;
          border-radius: 25px;
          padding: 39px;
          box-shadow: 0 20px 65px rgba(48, 30, 91, .09);
        }

        .cp-form-icon {
          width: 54px;
          height: 54px;
          display: grid;
          place-items: center;
          color: white;
          border-radius: 17px;
          background: linear-gradient(135deg, #7040cf, #9a70ee);
          box-shadow: 0 9px 20px rgba(112,64,207,.25);
          margin-bottom: 25px;
        }

        .cp-form-icon svg {
          width: 25px;
          height: 25px;
        }

        .cp-auth-card h2 {
          margin: 0 0 9px;
          font-size: 29px;
          letter-spacing: -.8px;
          color: #251b42;
        }

        .cp-subtitle {
          margin: 0 0 30px;
          color: #8a849b;
          font-size: 14px;
          line-height: 1.6;
        }

        .cp-field {
          display: block;
          margin-bottom: 19px;
        }

        .cp-field-label {
          display: block;
          margin-bottom: 9px;
          color: #413953;
          font-size: 13px;
          font-weight: 700;
        }

        .cp-input-wrap {
          height: 53px;
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 0 15px;
          border: 1.5px solid #e9e5f1;
          border-radius: 12px;
          background: #fcfbff;
          transition: .2s ease;
        }

        .cp-input-wrap:focus-within {
          border-color: #895ee0;
          background: white;
          box-shadow: 0 0 0 4px rgba(137,94,224,.10);
        }

        .cp-input-wrap svg {
          width: 18px;
          height: 18px;
          color: #9b91b0;
          flex-shrink: 0;
        }

        .cp-input-wrap input {
          width: 100%;
          min-width: 0;
          border: none;
          outline: none;
          background: transparent;
          color: #302744;
          font-size: 14px;
          font-family: inherit;
        }

        .cp-input-wrap input::placeholder {
          color: #aaa4b6;
        }

        .cp-error {
          padding: 12px 14px;
          border-radius: 10px;
          background: #fff0f0;
          color: #c53b46;
          font-size: 13px;
          margin: 5px 0 17px;
          border: 1px solid #ffdada;
        }

        .cp-submit {
          width: 100%;
          height: 54px;
          border: none;
          border-radius: 12px;
          background: linear-gradient(110deg, #6635bd, #8958df);
          color: white;
          font-size: 15px;
          font-weight: 750;
          cursor: pointer;
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 10px;
          box-shadow: 0 9px 22px rgba(102,53,189,.22);
          transition: .2s ease;
          margin-top: 8px;
        }

        .cp-submit:hover:not(:disabled) {
          transform: translateY(-2px);
          box-shadow: 0 13px 27px rgba(102,53,189,.3);
        }

        .cp-submit:disabled {
          opacity: .65;
          cursor: not-allowed;
        }

        .cp-submit svg {
          width: 18px;
          height: 18px;
        }

        .cp-switch {
          text-align: center;
          color: #898398;
          font-size: 13px;
          margin: 25px 0 0;
        }

        .cp-switch a {
          color: #7545c8;
          font-weight: 800;
          text-decoration: none;
          margin-left: 4px;
        }

        .cp-switch a:hover {
          text-decoration: underline;
        }

        .cp-secure-note {
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 7px;
          color: #aaa4b6;
          font-size: 11px;
          margin-top: 25px;
        }

        .cp-secure-note svg {
          width: 14px;
          height: 14px;
        }

        @media (max-width: 900px) {
          .cp-auth-left {
            width: 43%;
            padding: 35px 5%;
          }

          .cp-auth-right {
            padding: 30px 22px;
          }

          .cp-auth-card {
            padding: 30px 25px;
          }

          .cp-hero h1 {
            font-size: 39px;
          }
        }

        @media (max-width: 650px) {
          .cp-auth {
            display: block;
            padding: 0;
          }

          .cp-auth-left {
            width: 100%;
            min-height: auto;
            padding: 25px 25px 30px;
          }

          .cp-brand {
            font-size: 20px;
          }

          .cp-hero {
            margin: 38px 0 8px;
          }

          .cp-hero h1 {
            font-size: 36px;
            margin: 18px 0 13px;
          }

          .cp-hero p {
            font-size: 14px;
          }

          .cp-benefits {
            display: none;
          }

          .cp-left-footer {
            display: none;
          }

          .cp-auth-right {
            padding: 28px 18px 40px;
          }

          .cp-auth-card {
            max-width: 460px;
            padding: 29px 24px;
          }

          .cp-auth-card h2 {
            font-size: 26px;
          }
        }
      `}</style>

      <section className="cp-auth-left">
        <div className="cp-brand">
          <span className="cp-brand-icon">C</span>
          <span>CareerSync AI</span>
        </div>

        <div className="cp-hero">
          <span className="cp-eyebrow">
            <Sparkles size={14} />
            YOUR CAREER, ORGANIZED
          </span>

          <h1>
            Make every application
            <br />
            <span>move you forward.</span>
          </h1>

          <p>
            One workspace to organize opportunities, prepare smarter,
            and understand how your skills match the role.
          </p>

          <div className="cp-benefits">
            <div className="cp-benefit">
              <CheckCircle2 size={19} />
              Track all your job applications
            </div>
            <div className="cp-benefit">
              <CheckCircle2 size={19} />
              Analyze your resume against jobs
            </div>
            <div className="cp-benefit">
              <CheckCircle2 size={19} />
              Stay organized throughout your journey
            </div>
          </div>
        </div>

        <div className="cp-left-footer">
          Plan with purpose. Apply with confidence.
        </div>
      </section>

      <section className="cp-auth-right">
        <form className="cp-auth-card" onSubmit={submit}>
          <div className="cp-form-icon">
            <BriefcaseBusiness />
          </div>

          <h2>{isRegister ? "Create your account" : "Welcome back!"}</h2>

          <p className="cp-subtitle">
            {isRegister
              ? "Start organizing your job search today."
              : "Sign in to continue to your CareerSync AI workspace."}
          </p>

          {isRegister && (
            <label className="cp-field">
              <span className="cp-field-label">Full name</span>
              <div className="cp-input-wrap">
                <User />
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your full name"
                  required
                  maxLength="80"
                />
              </div>
            </label>
          )}

          <label className="cp-field">
            <span className="cp-field-label">Email address</span>
            <div className="cp-input-wrap">
              <Mail />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                required
              />
            </div>
          </label>

          <label className="cp-field">
            <span className="cp-field-label">Password</span>
            <div className="cp-input-wrap">
              <Lock />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                required
                minLength="8"
              />
            </div>
          </label>

          {error && <div className="cp-error">{error}</div>}

          <button className="cp-submit" type="submit" disabled={busy}>
            {busy
              ? "Please wait..."
              : isRegister
              ? "Create account"
              : "Sign in"}
            {!busy && <ArrowRight />}
          </button>

          <p className="cp-switch">
            {isRegister
              ? "Already have an account?"
              : "New to CareerSync AI?"}
            <Link to={isRegister ? "/login" : "/register"}>
              {isRegister ? "Sign in" : "Create an account"}
            </Link>
          </p>

          <div className="cp-secure-note">
            <Lock />
            Your account information stays secure
          </div>
        </form>
      </section>
    </div>
  );
}
