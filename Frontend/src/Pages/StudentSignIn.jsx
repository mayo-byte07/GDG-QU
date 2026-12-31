import { useState } from "react";
import { Navigate } from "react-router-dom";
import { supabase } from "../lib/supabase";
import { useAuth } from "../context/AuthContext";
import gdgLogo from "../assets/logos/gdg_long.png";
import "./student-signin.css";

export default function StudentSignIn() {
  const { user, loading } = useAuth();
  const [mode, setMode] = useState("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const redirectTo = import.meta.env.VITE_AUTH_REDIRECT_URL?.trim() || window.location.origin + "/dashboard";
  if (!loading && user) return <Navigate to="/dashboard" replace />;
  const switchMode = () => { setMode(mode === "signin" ? "signup" : "signin"); setError(""); setMessage(""); };
  const run = async (action) => {
    if (!supabase) { setError("Sign-in is not configured."); return; }
    setBusy(true); setError(""); setMessage("");
    try { await action(); } catch (e) { setError(e.message || "Sign-in failed."); } finally { setBusy(false); }
  };
  const submit = (e) => {
    e.preventDefault();
    run(async () => {
      const result = mode === "signin"
        ? await supabase.auth.signInWithPassword({ email: email.trim(), password })
        : await supabase.auth.signUp({ email: email.trim(), password, options: { emailRedirectTo: redirectTo } });
      if (result.error) throw result.error;
      if (result.data.session) window.location.replace("/dashboard");
      else setMessage("Check your email to confirm your account, then sign in.");
    });
  };
  const reset = () => {
    if (!email.trim()) { setError("Enter your email first."); return; }
    run(async () => {
      const { error } = await supabase.auth.resetPasswordForEmail(email.trim(), { redirectTo: new URL("/reset-password", redirectTo).href });
      if (error) throw error;
      setMessage("If an account exists, a password reset link has been sent.");
    });
  };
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
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const submit = async e => {
    e.preventDefault(); setBusy(true); setError("");
    try {
      if (!supabase) throw Error("Sign-in is not configured.");
      const { error } = await supabase.auth.updateUser({ password });
      if (error) throw error;
      window.location.replace("/dashboard");
    } catch (e) { setError(e.message); } finally { setBusy(false); }
  };
  return <main className="student-auth"><section className="student-auth-card">
    <h1>Set a new password</h1>
    <form onSubmit={submit}><label>New password<input type="password" autoComplete="new-password" minLength={6} required value={password} onChange={e => setPassword(e.target.value)} /></label>
      <button className="student-auth-submit" disabled={busy}>Update password</button></form>
    {error && <p role="alert" className="student-auth-error">{error}</p>}
  </section></main>;
}
