import { FormEvent, useState } from "react";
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
    event.preventDefault();
    setError("");
    try {
      const user = await authApi.login({ email, password });
      dispatch(setUser(user));
      const requestedPath = (location.state as { from?: string })?.from;
      navigate(requestedPath || "/account");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to sign in");
    }
  };
  return (
    <main className={`account-scope ${accountStyles.moduleAnchor}`}>
      <div className="account-container">
        <section className="account-intro">
          <p className="eyebrow">NAL — NOTAM A LIFESTYLE</p>
          <h1>
            Your account.
            <br />
            Your experience.
          </h1>
          <p>Sign in to manage your account and stay connected with NAL.</p>
        </section>
        <section className="account-card">
          <div className="tabs">
            <button className="tab active" type="button">
              Sign In
            </button>
            <Link className="tab" to="/register">
              Create Account
            </Link>
          </div>
          <form onSubmit={submit}>
            <h2>Welcome back.</h2>
            <p className="form-subtitle">Enter your details to continue.</p>
            <label htmlFor="loginEmail">Email address</label>
            <input
              id="loginEmail"
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <label htmlFor="loginPassword">Password</label>
            <input
              id="loginPassword"
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <button className="submit-btn" type="submit">
              Sign In
            </button>
            {error && (
              <p className="form-message" role="alert">
                {error}
              </p>
            )}
            <p className="switch-text">
              New to NAL?{" "}
              <Link className="text-button" to="/register">
                Create an account
              </Link>
            </p>
          </form>
        </section>
      </div>
    </main>
  );
}

export function Register() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const submit = async (event: FormEvent) => {
    event.preventDefault();
    setMessage("");
    setError("");
    try {
      await authApi.register(form);
      setMessage("Account created. Check your email to verify your account.");
      setTimeout(() => navigate("/login"), 1200);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to register");
    }
  };
  return (
    <main className={`account-scope ${accountStyles.moduleAnchor}`}>
      <div className="account-container">
        <section className="account-intro">
          <p className="eyebrow">NAL — NOTAM A LIFESTYLE</p>
          <h1>
            Your account.
            <br />
            Your experience.
          </h1>
          <p>
            Create an account to manage your orders and stay connected with NAL.
          </p>
        </section>
        <section className="account-card">
          <div className="tabs">
            <Link className="tab" to="/login">
              Sign In
            </Link>
            <button className="tab active" type="button">
              Create Account
            </button>
          </div>
          <form onSubmit={submit}>
            <h2>Create your account.</h2>
            <p className="form-subtitle">Join the NAL community.</p>
            <label htmlFor="fullName">Full name</label>
            <input
              id="fullName"
              type="text"
              placeholder="Your full name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              required
            />
            <label htmlFor="registerEmail">Email address</label>
            <input
              id="registerEmail"
              type="email"
              placeholder="you@example.com"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              required
            />
            <label htmlFor="registerPassword">Password</label>
            <input
              id="registerPassword"
              type="password"
              placeholder="At least 8 characters"
              minLength={8}
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              required
            />
            <button className="submit-btn" type="submit">
              Create Account
            </button>
            {(message || error) && (
              <p className="form-message" role="alert">
                {message || error}
              </p>
            )}
            <p className="switch-text">
              Already have an account?{" "}
              <Link className="text-button" to="/login">
                Sign in
              </Link>
            </p>
          </form>
        </section>
      </div>
    </main>
  );
}

export function AdminLogin() {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const submit = async (event: FormEvent) => {
    event.preventDefault();
    setError("");
    try {
      const user = await authApi.login({ email, password });
      if (!(user.roles?.includes("ADMIN") || user.role === "ADMIN")) {
        setError("This account does not have administrator access.");
        return;
      }
      dispatch(setUser(user));
      navigate("/admin");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to sign in");
    }
  };
  return (
    <main
      className={`account-scope ${accountStyles.moduleAnchor} ${loginStyles.moduleAnchor}`}
    >
      <div className="account-container">
        <section className="account-intro">
          <Link to="/" aria-label="Back to store">
            <img
              className="admin-login-logo"
              src="/images/nal-logo.jpg"
              alt="NOTAM A LIFESTYLE"
            />
          </Link>
          <h1>
            Run the brand.
            <br />
            Shape the future.
          </h1>
          <p className="admin-login-description">
            Manage your catalog, customers, orders, and broadcasts from one
            place.
          </p>
          <Link to="/" className="admin-login-back-link">
            ← Back to store
          </Link>
        </section>
        <section className="account-card">
          <form onSubmit={submit}>
            <h2>Welcome back.</h2>
            <p className="form-subtitle">
              Sign in to continue to your dashboard.
            </p>
            <label htmlFor="adminEmail">Email address</label>
            <input
              id="adminEmail"
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <label htmlFor="adminPassword">Password</label>
            <input
              id="adminPassword"
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <button className="submit-btn" type="submit">
              Sign In
            </button>
            {error && (
              <p id="loginMessage" role="alert">
                {error}
              </p>
            )}
            <p className="login-footnote">AUTHORIZED PERSONNEL ONLY</p>
          </form>
        </section>
      </div>
    </main>
  );
}

export function VerifyEmail() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [message, setMessage] = useState("");
  const [resending, setResending] = useState(false);
  const submit = async (event: FormEvent) => {
    event.preventDefault();
    setMessage("");
    try {
      await authApi.verifyEmail({ email, otp });
      setMessage("Email verified. You can now sign in.");
    } catch (err) {
      setMessage(
        err instanceof Error ? err.message : "This code is invalid or expired.",
      );
    }
  };
  const resend = async () => {
    setResending(true);
    setMessage("");
    try {
      await authApi.resendVerification(email);
      setMessage("A new verification code has been sent.");
    } catch (err) {
      setMessage(
        err instanceof Error ? err.message : "Unable to resend the code.",
      );
    } finally {
      setResending(false);
    }
  };
  return (
    <main className={`account-scope ${accountStyles.moduleAnchor}`}>
      <div className="account-container">
        <section className="account-intro">
          <p className="eyebrow">NAL — EMAIL VERIFICATION</p>
          <h1>
            One last step.
            <br />
            Welcome to NAL.
          </h1>
          <p>Enter the six-digit code sent to your email address.</p>
        </section>
        <section className="account-card">
          <form onSubmit={submit}>
            <h2>Verify your email.</h2>
            <p className="form-subtitle">Your code expires after 10 minutes.</p>
            <label htmlFor="verificationEmail">Email address</label>
            <input
              id="verificationEmail"
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
            />
            <label htmlFor="verificationOtp">Verification code</label>
            <input
              id="verificationOtp"
              inputMode="numeric"
              pattern="[0-9]{6}"
              maxLength={6}
              placeholder="six-digit code"
              value={otp}
              onChange={(event) =>
                setOtp(event.target.value.replace(/\D/g, "").slice(0, 6))
              }
              required
            />
            <button className="submit-btn" type="submit">
              Verify Email
            </button>
            {message && (
              <p className="form-message" role="alert">
                {message}
              </p>
            )}
            <p className="switch-text">
              <button
                className="text-button"
                type="button"
                onClick={resend}
                disabled={resending || !email}
              >
                {resending ? "Sending…" : "Resend code"}
              </button>{" "}
              ·{" "}
              <button
                className="text-button"
                type="button"
                onClick={() => navigate("/login")}
              >
                Continue to sign in
              </button>
            </p>
          </form>
        </section>
      </div>
    </main>
  );
}
