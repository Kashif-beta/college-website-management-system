import { useState } from "react";
import { Link } from "react-router-dom";
import { studentLogin, requestStudentPasswordReset } from "../api/studentApi";
import ThemeToggle from "../components/ThemeToggle";

const inputClass =
  "w-full border border-[var(--line)] bg-[var(--paper)] p-3.5 rounded-lg text-[var(--ink-600)] " +
  "focus:outline-none focus:ring-2 focus:ring-[var(--gold)] focus:border-transparent transition-base";

function IdentifierField({ loginType, setLoginType, value, onChange }) {
  return (
    <div>
      <div className="flex items-center justify-between mb-1.5">
        <label className="block text-xs font-semibold uppercase tracking-wider text-[var(--muted)]">
          {loginType === "email" ? "Email address" : "Phone number"}
        </label>
        <div className="flex rounded-full border border-[var(--line)] p-0.5 text-xs">
          {["email", "phone"].map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setLoginType(t)}
              className={`px-3 py-1 rounded-full font-semibold capitalize transition-base ${
                loginType === t
                  ? "bg-[var(--ink)] text-white"
                  : "text-[var(--muted)] hover:text-[var(--ink)]"
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>
      <input
        type={loginType === "email" ? "email" : "tel"}
        name="identifier"
        required
        value={value}
        onChange={onChange}
        placeholder={loginType === "email" ? "you@example.com" : "+91 9876543210"}
        className={inputClass}
      />
    </div>
  );
}

function StudentLogin() {
  const [view, setView] = useState("login"); // "login" | "forgot" | "sent"
  const [loginType, setLoginType] = useState("email");
  const [form, setForm] = useState({ identifier: "", password: "" });
  const [forgotIdentifier, setForgotIdentifier] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await studentLogin({ ...form, type: loginType });
      // TODO: redirect to the student dashboard once real auth is wired up
    } catch (err) {
      setError("We couldn't sign you in with those details. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleForgotSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await requestStudentPasswordReset({ identifier: forgotIdentifier, type: loginType });
      setView("sent");
    } catch (err) {
      setError("We couldn't find an account with those details.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex bg-[var(--paper)]">
      {/* Decorative panel */}
      <div className="hidden lg:flex w-[42%] bg-[var(--ink)] text-white relative overflow-hidden flex-col justify-between p-12">
        <div
          className="pointer-events-none absolute -top-32 -left-20 w-[480px] h-[480px] opacity-20 blur-3xl"
          style={{ background: "radial-gradient(circle, var(--gold) 0%, transparent 70%)" }}
        />
        <Link to="/" className="flex items-center gap-3 relative">
          <svg viewBox="0 0 40 40" className="w-10 h-10">
            <circle cx="20" cy="20" r="18" fill="none" stroke="var(--gold)" strokeWidth="1.2" />
            <circle cx="20" cy="20" r="14" fill="none" stroke="var(--gold)" strokeWidth="0.6" opacity="0.6" />
            <text x="20" y="25" textAnchor="middle" fontFamily="Fraunces, serif" fontSize="13" fill="var(--gold)" fontWeight="600">
              XYZ
            </text>
          </svg>
          <span className="font-display text-xl tracking-wide">XYZ College</span>
        </Link>

        <div className="relative">
          <p className="font-display text-3xl leading-snug">
            "Every record, every result, every notice — one portal away."
          </p>
          <p className="text-slate-400 text-sm mt-4">Student Portal</p>
        </div>

        <p className="relative text-slate-500 text-xs">
          Need admissions help instead? <Link to="/admissions" className="text-[var(--gold)] hover:underline">Visit Admissions</Link>
        </p>
      </div>

      {/* Form panel */}
      <div className="flex-1 flex flex-col">
        <div className="flex justify-between items-center p-6 lg:p-8">
          <Link to="/" className="lg:hidden font-display text-lg text-[var(--ink)]">XYZ College</Link>
          <div className="ml-auto">
            <ThemeToggle />
          </div>
        </div>

        <div className="flex-1 flex items-center justify-center px-6 pb-12">
          <div className="w-full max-w-md">
            {/* ---- Login view ---- */}
            {view === "login" && (
              <div className="animate-fade-in-up">
                <span className="font-num text-xs tracking-[0.3em] uppercase text-[var(--gold)]">Student Portal</span>
                <h1 className="font-display text-3xl text-[var(--ink)] mt-2 mb-8">Sign in to continue</h1>

                {error && (
                  <p className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg px-3 py-2 mb-4 animate-fade-in">
                    {error}
                  </p>
                )}

                <form onSubmit={handleLoginSubmit} className="space-y-5">
                  <IdentifierField
                    loginType={loginType}
                    setLoginType={setLoginType}
                    value={form.identifier}
                    onChange={(e) => setForm({ ...form, identifier: e.target.value })}
                  />

                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <label className="block text-xs font-semibold uppercase tracking-wider text-[var(--muted)]">
                        Password
                      </label>
                      <button
                        type="button"
                        onClick={() => { setView("forgot"); setError(""); }}
                        className="text-xs font-semibold text-[var(--gold)] hover:underline"
                      >
                        Forgot password?
                      </button>
                    </div>
                    <input
                      type="password"
                      name="password"
                      required
                      value={form.password}
                      onChange={(e) => setForm({ ...form, password: e.target.value })}
                      placeholder="••••••••"
                      className={inputClass}
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-[var(--ink)] text-white py-3.5 rounded-lg font-semibold tracking-wide
                      hover:bg-[var(--gold)] hover:text-[var(--ink)] transition-base disabled:opacity-60"
                  >
                    {loading ? "Signing in…" : "Sign In"}
                  </button>
                </form>

                <p className="text-center text-sm text-[var(--muted)] mt-8">
                  Are you an administrator?{" "}
                  <Link to="/admin/login" className="text-[var(--gold)] font-semibold hover:underline">
                    Go to Admin Login
                  </Link>
                </p>
              </div>
            )}

            {/* ---- Forgot password view ---- */}
            {view === "forgot" && (
              <div className="animate-fade-in-up">
                <button
                  onClick={() => { setView("login"); setError(""); }}
                  className="text-sm text-[var(--muted)] hover:text-[var(--ink)] transition-base mb-6 inline-flex items-center gap-1.5"
                >
                  ← Back to sign in
                </button>

                <span className="font-num text-xs tracking-[0.3em] uppercase text-[var(--gold)]">Reset Access</span>
                <h1 className="font-display text-3xl text-[var(--ink)] mt-2 mb-3">Forgot your password?</h1>
                <p className="text-[var(--ink-600)] text-sm mb-8">
                  Enter the email or phone number linked to your student account and
                  we'll send you instructions to reset your password.
                </p>

                {error && (
                  <p className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg px-3 py-2 mb-4 animate-fade-in">
                    {error}
                  </p>
                )}

                <form onSubmit={handleForgotSubmit} className="space-y-5">
                  <IdentifierField
                    loginType={loginType}
                    setLoginType={setLoginType}
                    value={forgotIdentifier}
                    onChange={(e) => setForgotIdentifier(e.target.value)}
                  />

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-[var(--ink)] text-white py-3.5 rounded-lg font-semibold tracking-wide
                      hover:bg-[var(--gold)] hover:text-[var(--ink)] transition-base disabled:opacity-60"
                  >
                    {loading ? "Sending…" : "Send Reset Instructions"}
                  </button>
                </form>
              </div>
            )}

            {/* ---- Sent confirmation view ---- */}
            {view === "sent" && (
              <div className="animate-fade-in-up text-center">
                <div className="mx-auto mb-6 w-14 h-14 rounded-full border border-[var(--gold)] flex items-center justify-center">
                  <svg viewBox="0 0 24 24" fill="none" stroke="var(--gold)" strokeWidth="1.6" className="w-6 h-6">
                    <path d="M4 6h16v12H4V6Zm0 0 8 7 8-7" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <h1 className="font-display text-3xl text-[var(--ink)] mb-3">Check your {loginType}</h1>
                <p className="text-[var(--ink-600)] text-sm mb-8">
                  If an account exists for{" "}
                  <span className="font-semibold text-[var(--ink)]">{forgotIdentifier}</span>, reset
                  instructions are on their way.
                </p>
                <button
                  onClick={() => { setView("login"); setForgotIdentifier(""); }}
                  className="text-sm font-semibold text-[var(--gold)] hover:underline"
                >
                  ← Back to sign in
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default StudentLogin;