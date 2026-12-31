import { useState } from "react";
import { Navigate } from "react-router-dom";
import {
  FaArrowLeft,
  FaAward,
  FaCalendarAlt,
  FaCode,
  FaEye,
  FaEyeSlash,
} from "react-icons/fa";
import { supabase } from "../lib/supabase";
import { useAuth } from "../context/AuthContext";
import gdgLogo from "../assets/logos/gdg_long.png";
import "./student-signin.css";

export default function StudentSignIn() {
  const { user, loading } = useAuth();
  const [mode, setMode] = useState("signin"); // "signin" | "signup" | "forgot"
  const [email, setEmail] = useState("");
  const [resetEmail, setResetEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const redirectTo =
    import.meta.env.VITE_AUTH_REDIRECT_URL?.trim() ||
    `${window.location.origin}/dashboard`;

  if (!loading && user) return <Navigate to="/dashboard" replace />;

  const switchMode = (nextMode) => {
    setMode(nextMode);
    setError("");
    setMessage("");
    if (nextMode === "forgot") {
      setResetEmail((prev) => email.trim() || prev);
    }
  };

  const run = async (action) => {
    if (!supabase) {
      setError("Sign-in is not configured.");
      return;
    }
    setBusy(true);
    setError("");
    setMessage("");
    try {
      await action();
    } catch (e) {
      setError(e.message || "Request failed.");
    } finally {
      setBusy(false);
    }
  };

  const submit = (e) => {
    e.preventDefault();
    run(async () => {
      const result =
        mode === "signin"
          ? await supabase.auth.signInWithPassword({
              email: email.trim(),
              password,
            })
          : await supabase.auth.signUp({
              email: email.trim(),
              password,
              options: { emailRedirectTo: redirectTo },
            });
      if (result.error) throw result.error;
      if (result.data.session) window.location.replace("/dashboard");
      else
        setMessage(
          "Check your email to confirm your account, then sign in."
        );
    });
  };

  const handleResetSubmit = (e) => {
    e.preventDefault();
    const targetEmail = resetEmail.trim();
    if (!targetEmail) {
      setError("Please enter your email address.");
      return;
    }
  const reset = () => {
    if (!email.trim()) { setError("Enter your email first."); return; }
    run(async () => {
      const resetRedirect = new URL(
        "/reset-password",
        window.location.origin
      ).href;
      const { error: resetError } =
        await supabase.auth.resetPasswordForEmail(targetEmail, {
          redirectTo: resetRedirect,
        });
      if (resetError) throw resetError;
      setEmail(targetEmail);
      setMessage(
        "If an account exists for that email, a password reset link has been sent. Check your inbox and spam folder."
      );
    });
  };

  const headerCopy =
    mode === "signin"
      ? {
          title: "Welcome back",
          subtitle: "Sign in to your GDG QU dashboard and achievements.",
        }
      : mode === "signup"
      ? {
          title: "Create your account",
          subtitle: "Join the GDG on Campus Quantum University portal.",
        }
      : {
          title: "Reset your password",
          subtitle:
            "Enter your registered email and we will send a recovery link.",
        };

  return (
    <main className="student-auth">
      <div className="student-auth-shell">
        {/* Left Branding Panel */}
        <aside className="student-auth-showcase" aria-hidden="true">
          <div className="showcase-brand">
            <img src={gdgLogo} alt="GDG on Campus Quantum University" />
            <span className="gdg-pill">Student Portal</span>
          </div>

          <div className="showcase-copy">
            <h2>
              Learn, build &amp; grow with{" "}
              <span className="gdg-highlight">GDG on Campus</span>
            </h2>
            <p>
              Sign in to access your Quantum University chapter dashboard,
              verified certificates, event passes, and achievement badges.
            </p>
          </div>

          <ul className="showcase-features">
            <li>
              <span className="feat-icon feat-blue">
                <FaAward />
              </span>
              <div>
                <strong>Verified Certificates</strong>
                <span>Download workshop &amp; hackathon credentials anytime.</span>
              </div>
            </li>
            <li>
              <span className="feat-icon feat-red">
                <FaCalendarAlt />
              </span>
              <div>
                <strong>Campus Events</strong>
                <span>Track RSVPs, study jams, and upcoming tech talks.</span>
              </div>
            </li>
            <li>
              <span className="feat-icon feat-green">
                <FaCode />
              </span>
              <div>
                <strong>Member Achievements</strong>
                <span>Showcase your badges and community contributions.</span>
              </div>
            </li>
          </ul>

          <div className="gdg-dots">
            <span className="dot-blue" />
            <span className="dot-red" />
            <span className="dot-yellow" />
            <span className="dot-green" />
          </div>
        </aside>

        {/* Right Form Panel */}
        <section className="student-auth-card">
          <div className="mobile-logo">
            <img src={gdgLogo} alt="GDG on Campus Quantum University" />
          </div>

          <header className="student-auth-header">
            <h1>{headerCopy.title}</h1>
            <p>{headerCopy.subtitle}</p>
          </header>

          {mode === "forgot" ? (
            <div className="forgot-password-panel">
              <form onSubmit={handleResetSubmit} className="student-auth-form">
                <label className="field-group">
                  <span>Registered email address</span>
                  <input
                    type="email"
                    autoComplete="email"
                    placeholder="you@quantumuniversity.edu.in"
                    required
                    value={resetEmail}
                    onChange={(e) => setResetEmail(e.target.value)}
                  />
                </label>

                <button
                  className="student-auth-submit"
                  type="submit"
                  disabled={busy || loading}
                >
                  {busy ? "Sending link…" : "Send reset link"}
                </button>
              </form>

              <button
                type="button"
                className="student-auth-back"
                onClick={() => switchMode("signin")}
              >
                <FaArrowLeft />
                <span>Back to sign in</span>
              </button>
            </div>
          ) : (
            <>
              <form onSubmit={submit} className="student-auth-form">
                <label className="field-group">
                  <span>Email address</span>
                  <input
                    type="email"
                    autoComplete="email"
                    placeholder="you@quantumuniversity.edu.in"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </label>

                <div className="field-group">
                  <div className="label-row">
                    <label htmlFor="student-password">Password</label>
                    {mode === "signin" && (
                      <button
                        className="student-auth-text"
                        type="button"
                        disabled={busy}
                        onClick={() => switchMode("forgot")}
                      >
                        Forgot password?
                      </button>
                    )}
                  </div>
                  <div className="password-wrap">
                    <input
                      id="student-password"
                      type={showPassword ? "text" : "password"}
                      autoComplete={
                        mode === "signin" ? "current-password" : "new-password"
                      }
                      placeholder="••••••••"
                      required
                      minLength={6}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                    />
                    <button
                      type="button"
                      className="toggle-password"
                      onClick={() => setShowPassword((prev) => !prev)}
                      aria-label={
                        showPassword ? "Hide password" : "Show password"
                      }
                    >
                      {showPassword ? <FaEyeSlash /> : <FaEye />}
                    </button>
                  </div>
                </div>

                <button
                  className="student-auth-submit"
                  type="submit"
                  disabled={busy || loading}
                >
                  {busy
                    ? "Please wait…"
                    : mode === "signin"
                    ? "Sign in"
                    : "Create account"}
                </button>
              </form>

              <p className="student-auth-switch">
                {mode === "signin"
                  ? "New to GDG QU?"
                  : "Already have an account?"}{" "}
                <button
                  type="button"
                  className="student-auth-text"
                  onClick={() =>
                    switchMode(mode === "signin" ? "signup" : "signin")
                  }
                >
                  {mode === "signin" ? "Sign up" : "Sign in"}
                </button>
              </p>
            </>
          )}

          {error && (
            <p role="alert" className="student-auth-alert error">
              {error}
            </p>
          )}
          {message && (
            <p role="status" className="student-auth-alert success">
              {message}
            </p>
          )}
        </section>
      </div>
    </main>
  );
  return <main className="student-auth">
    <section className="student-auth-card">
      <img src={gdgLogo} alt="GDG on Campus Quantum University" />
      <h1>{mode === "signin" ? "Sign in" : "Create an account"}</h1>
      <p>Access your GDG QU dashboard, certificates and achievements.</p>
      <form onSubmit={submit}>
        <label>Email address<input type="email" autoComplete="email" required value={email} onChange={e => setEmail(e.target.value)} /></label>
        <label>Password<input type="password" autoComplete={mode === "signin" ? "current-password" : "new-password"} required minLength={6} value={password} onChange={e => setPassword(e.target.value)} /></label>
        {mode === "signin" && <button className="student-auth-text" type="button" disabled={busy} onClick={reset}>Forgot password?</button>}
        <button className="student-auth-submit" disabled={busy || loading}>{busy ? "Please wait…" : mode === "signin" ? "Sign in" : "Sign up"}</button>
      </form>
      {error && <p role="alert" className="student-auth-error">{error}</p>}
      {message && <p role="status">{message}</p>}
      <p className="student-auth-switch">{mode === "signin" ? "New to GDG QU?" : "Already have an account?"} <button className="student-auth-text" onClick={switchMode}>{mode === "signin" ? "Sign up" : "Sign in"}</button></p>
    </section>
  </main>;
}

export function ResetStudentPassword() {
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      if (!supabase) throw Error("Sign-in is not configured.");
      const { error: updateError } = await supabase.auth.updateUser({
        password,
      });
      if (updateError) throw updateError;
      window.location.replace("/dashboard");
    } catch (e) {
      setError(e.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <main className="student-auth">
      <div className="student-auth-shell student-auth-shell--compact">
        <section className="student-auth-card">
          <div className="mobile-logo always-show">
            <img src={gdgLogo} alt="GDG on Campus Quantum University" />
          </div>
          <header className="student-auth-header">
            <h1>Set a new password</h1>
            <p>
              Choose a strong password (at least 6 characters) for your account.
            </p>
          </header>
          <form onSubmit={submit} className="student-auth-form">
            <div className="field-group">
              <label htmlFor="new-password">New password</label>
              <div className="password-wrap">
                <input
                  id="new-password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="new-password"
                  placeholder="••••••••"
                  minLength={6}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
                <button
                  type="button"
                  className="toggle-password"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <FaEyeSlash /> : <FaEye />}
                </button>
              </div>
            </div>
            <button
              className="student-auth-submit"
              type="submit"
              disabled={busy}
            >
              {busy ? "Updating…" : "Update password"}
            </button>
          </form>
          {error && (
            <p role="alert" className="student-auth-alert error">
              {error}
            </p>
          )}
        </section>
      </div>
    </main>
  );
}