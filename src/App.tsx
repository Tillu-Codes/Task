import { useEffect, useRef, useState, type FormEvent } from "react";
import OrbitHero from "./components/OrbitHero";
import IntroVideo from "./components/IntroVideo";
import UserPage, { type Session } from "./components/UserPage";
import "./App.css";

type Role = "user" | "admin";

const Icon = {
  user: (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="8" cy="5.2" r="2.7" />
      <path d="M2.6 13.4c.7-2.4 2.8-3.7 5.4-3.7s4.7 1.3 5.4 3.7" />
    </svg>
  ),
  admin: (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
      <path d="M8 1.8l4.6 1.8v4c0 2.9-1.9 5.3-4.6 6.4-2.7-1.1-4.6-3.5-4.6-6.4v-4L8 1.8z" />
      <path d="M6.1 8.1l1.3 1.3 2.5-2.6" />
    </svg>
  ),
  close: (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
      <path d="M4.5 4.5l7 7M11.5 4.5l-7 7" />
    </svg>
  ),
  arrow: (
    <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M1.5 6h9M7 2.5L10.5 6 7 9.5" />
    </svg>
  ),
  info: (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round">
      <circle cx="8" cy="8" r="6.2" />
      <path d="M8 7.3v3.4M8 5.2v.1" />
    </svg>
  ),
  tick: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12.5l4.5 4.5L19 7" />
    </svg>
  ),
};

function LoginModal({
  role,
  onRole,
  onClose,
  onSuccess,
}: {
  role: Role;
  onRole: (r: Role) => void;
  onClose: () => void;
  onSuccess: (email: string, role: Role) => void;
}) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [code, setCode] = useState("");
  const [remember, setRemember] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);
  const emailRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    emailRef.current?.focus();
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose]);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (busy) return;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Enter a valid email address.");
      return;
    }
    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }
    if (role === "admin" && code.trim().length < 4) {
      setError("Enter your admin access code.");
      return;
    }
    setError("");
    setBusy(true);

    // Placeholder for the real auth call.
    window.setTimeout(() => {
      setBusy(false);
      setDone(true);
    }, 900);
  };

  return (
    <div
      className="si-overlay"
      role="dialog"
      aria-modal="true"
      aria-labelledby="si-title"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="si-card">
        <button type="button" className="si-close" aria-label="Close" onClick={onClose}>
          {Icon.close}
        </button>

        {done ? (
          <div className="si-done">
            <span className="si-tick">{Icon.tick}</span>
            <h3>Welcome back.</h3>
            <p>
              You are signed in as <strong>{email.trim()}</strong> with{" "}
              <strong>{role === "admin" ? "admin" : "user"}</strong> access.
            </p>
            <button
              type="button"
              className="si-submit"
              style={{ width: "100%" }}
              onClick={() => onSuccess(email.trim(), role)}
            >
              Continue to your space {Icon.arrow}
            </button>
          </div>
        ) : (
          <>
            <span className="si-mark">
              DEVCATALYST<sup>°</sup>
            </span>
            <h2 className="si-title" id="si-title">
              Sign in to <em>your space.</em>
            </h2>
            <p className="si-sub">Choose how you want to continue.</p>

            <div className="si-switch" role="tablist" aria-label="Account type">
              <span className={"si-thumb" + (role === "admin" ? " admin" : "")} />
              <button
                type="button"
                role="tab"
                aria-selected={role === "user"}
                onClick={() => {
                  onRole("user");
                  setError("");
                }}
              >
                {Icon.user} User
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={role === "admin"}
                onClick={() => {
                  onRole("admin");
                  setError("");
                }}
              >
                {Icon.admin} Admin
              </button>
            </div>

            <form className="si-form" onSubmit={submit} noValidate>
              <div className="si-field">
                <label htmlFor="si-email">Email</label>
                <input
                  ref={emailRef}
                  id="si-email"
                  type="email"
                  autoComplete="username"
                  placeholder="you@example.com"
                  value={email}
                  disabled={busy}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>

              <div className="si-field">
                <label htmlFor="si-pass">Password</label>
                <input
                  id="si-pass"
                  type="password"
                  autoComplete="current-password"
                  placeholder="••••••••"
                  value={password}
                  disabled={busy}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>

              {role === "admin" && (
                <div className="si-field">
                  <label htmlFor="si-code">Admin access code</label>
                  <input
                    id="si-code"
                    type="text"
                    inputMode="numeric"
                    placeholder="6-digit code"
                    value={code}
                    disabled={busy}
                    onChange={(e) => setCode(e.target.value)}
                  />
                </div>
              )}

              {role === "admin" && (
                <div className="si-notice">
                  {Icon.info}
                  <span>Admin sign-in is restricted to authorised staff. Activity is logged.</span>
                </div>
              )}

              {error && <p className="si-error">{error}</p>}

              <div className="si-row">
                <label className="si-check">
                  <input type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)} />
                  Keep me signed in
                </label>
                <button type="button" className="si-link">
                  Forgot password?
                </button>
              </div>

              <button type="submit" className="si-submit" disabled={busy}>
                {busy ? "Signing in…" : `Sign in as ${role === "admin" ? "admin" : "user"}`}
                {!busy && Icon.arrow}
              </button>
            </form>

            <p className="si-foot">
              New here?{" "}
              <button type="button" className="si-link">
                Create an account
              </button>
            </p>
          </>
        )}
      </div>
    </div>
  );
}

export default function App() {
  const [open, setOpen] = useState(false);
  const [role, setRole] = useState<Role>("user");
  const [session, setSession] = useState<Session | null>(null);
  // `?still` is the static preview used for screenshots: the hero animations are
  // settled and the intro video is skipped so the home page is visible at once.
  const STILL = typeof window !== "undefined" && /[?&]still/.test(window.location.search);
  // The intro plays on every fresh visit. The home page mounts as the overlay
  // starts fading out, so its entrance animation is already running behind it.
  const [homeMounted, setHomeMounted] = useState(STILL);
  const [introMounted, setIntroMounted] = useState(!STILL);

  return (
    <div className={"app" + (session ? "" : " app-hero")}>
      {session ? (
        <UserPage
          session={session}
          onSignOut={() => {
            setSession(null);
            setRole("user");
            window.scrollTo(0, 0);
          }}
        />
      ) : (
        homeMounted && (
          <OrbitHero
            primaryCta="Log in"
            ctaHidden={open || introMounted}
            onSignIn={() => {
              setRole("user");
              setOpen(true);
            }}
          />
        )
      )}
      {introMounted && (
        <IntroVideo onExitStart={() => setHomeMounted(true)} onDone={() => setIntroMounted(false)} />
      )}
      {open && (
        <LoginModal
          role={role}
          onRole={setRole}
          onClose={() => setOpen(false)}
          onSuccess={(email, signedInRole) => {
            setOpen(false);
            setSession({ email, role: signedInRole });
            window.scrollTo(0, 0);
          }}
        />
      )}
    </div>
  );
}
