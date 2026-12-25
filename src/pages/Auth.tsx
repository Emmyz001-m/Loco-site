import { FormEvent, useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { authApi } from "../lib/api/auth";
import { useAppDispatch } from "../lib/stores/hooks";
import { setUser } from "../lib/stores/auth";
import accountStyles from "../styles/Account.module.css";
import loginStyles from "../styles/Login.module.css";

export function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useAppDispatch();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const submit = async (event: FormEvent) => {
    event.preventDefault(); setError("");
    try {
      const user = await authApi.login({ email, password }); dispatch(setUser(user));
      navigate(user.role === "ADMIN" ? "/admin" : ((location.state as { from?: string })?.from || "/account"));
    } catch (err) { setError(err instanceof Error ? err.message : "Unable to sign in"); }
  };
  return <main className={`account-scope ${accountStyles.moduleAnchor}`}><div className="account-container">
    <section className="account-intro"><p className="eyebrow">NAL — NOTAM A LIFESTYLE</p><h1>Your account.<br />Your experience.</h1><p>Sign in to manage your account and stay connected with NAL.</p></section>
    <section className="account-card"><div className="tabs"><button className="tab active" type="button">Sign In</button><Link className="tab" to="/register">Create Account</Link></div>
      <form onSubmit={submit}><h2>Welcome back.</h2><p className="form-subtitle">Enter your details to continue.</p><label htmlFor="loginEmail">Email address</label><input id="loginEmail" type="email" placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} required /><label htmlFor="loginPassword">Password</label><input id="loginPassword" type="password" placeholder="Enter your password" value={password} onChange={(e) => setPassword(e.target.value)} required /><button className="submit-btn" type="submit">Sign In</button>{error && <p className="form-message" role="alert">{error}</p>}<p className="switch-text">New to NAL? <Link className="text-button" to="/register">Create an account</Link></p></form>
    </section></div></main>;
}

export function Register() {
  const navigate = useNavigate(); const [form, setForm] = useState({ name: "", email: "", password: "" }); const [message, setMessage] = useState(""); const [error, setError] = useState("");
  const submit = async (event: FormEvent) => { event.preventDefault(); setMessage(""); setError(""); try { await authApi.register(form); setMessage("Account created. Check your email to verify your account."); setTimeout(() => navigate("/login"), 1200); } catch (err) { setError(err instanceof Error ? err.message : "Unable to register"); } };
  return <main className={`account-scope ${accountStyles.moduleAnchor}`}><div className="account-container">
    <section className="account-intro"><p className="eyebrow">NAL — NOTAM A LIFESTYLE</p><h1>Your account.<br />Your experience.</h1><p>Create an account to manage your orders and stay connected with NAL.</p></section>
    <section className="account-card"><div className="tabs"><Link className="tab" to="/login">Sign In</Link><button className="tab active" type="button">Create Account</button></div>
      <form onSubmit={submit}><h2>Create your account.</h2><p className="form-subtitle">Join the NAL community.</p><label htmlFor="fullName">Full name</label><input id="fullName" type="text" placeholder="Your full name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required /><label htmlFor="registerEmail">Email address</label><input id="registerEmail" type="email" placeholder="you@example.com" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required /><label htmlFor="registerPassword">Password</label><input id="registerPassword" type="password" placeholder="At least 8 characters" minLength={8} value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} required /><button className="submit-btn" type="submit">Create Account</button>{(message || error) && <p className="form-message" role="alert">{message || error}</p>}<p className="switch-text">Already have an account? <Link className="text-button" to="/login">Sign in</Link></p></form>
    </section></div></main>;
}

export function AdminLogin() {
  const navigate = useNavigate(); const dispatch = useAppDispatch(); const [email, setEmail] = useState(""); const [password, setPassword] = useState(""); const [error, setError] = useState("");
  const submit = async (event: FormEvent) => { event.preventDefault(); setError(""); try { const user = await authApi.login({ email, password }); if (user.role !== "ADMIN") { setError("This account does not have administrator access."); return; } dispatch(setUser(user)); navigate("/admin"); } catch (err) { setError(err instanceof Error ? err.message : "Unable to sign in"); } };
  return <main className={`login-layout ${loginStyles.moduleAnchor}`}><section className="login-brand"><Link to="/" className="brand-logo">NAL<span>.</span></Link><p className="brand-label">NOTAM A LIFESTYLE · ADMIN</p><h1>Run the brand.<br />Shape the future.</h1><p className="brand-description">Manage your catalog, customers, orders, and broadcasts from one place.</p><Link to="/" className="back-link">← Back to store</Link></section><section className="login-panel"><form className="login-card" onSubmit={submit}><p className="eyebrow">NAL ADMINISTRATION</p><h2>Welcome back.</h2><p className="login-subtitle">Sign in to continue to your dashboard.</p><label htmlFor="adminEmail">Email address</label><input id="adminEmail" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required /><label htmlFor="adminPassword">Password</label><input id="adminPassword" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required /><button type="submit">Sign in</button>{error && <p id="loginMessage" role="alert">{error}</p>}<p className="login-footnote">AUTHORIZED PERSONNEL ONLY · NAL 2026</p></form></section></main>;
}

export function VerifyEmail() {
  const navigate = useNavigate(); const token = new URLSearchParams(window.location.search).get("token"); const [message, setMessage] = useState("Verifying…");
  useEffect(() => { if (!token) { setMessage("Verification token missing."); return; } authApi.verifyEmail(token).then(() => setMessage("Email verified. You can now sign in.")).catch(() => setMessage("This verification link is invalid or expired.")); }, [token]);
  return <main className={`account-scope ${accountStyles.moduleAnchor}`}><div className="account-container"><section className="account-card"><h2>{message}</h2><button className="submit-btn" onClick={() => navigate("/login")}>Continue to sign in</button></section></div></main>;
}
