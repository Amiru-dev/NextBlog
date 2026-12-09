"use client";

import Link from "next/link";
import { signIn } from "next-auth/react";
import { useState } from "react";

type OAuthProviders = { google: boolean; github: boolean };
type LoginFormProps = {
  providers: OAuthProviders;
  callbackUrl: string;
  initialError?: string;
};

export function LoginForm({ providers, callbackUrl, initialError = "" }: LoginFormProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(initialError);
  const [isPending, setIsPending] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setIsPending(true);
    try {
      const result = await signIn("credentials", { email, password, redirect: false, callbackUrl });
      if (!result || result.error) { setError("Invalid credentials"); return; }
      window.location.href = callbackUrl;
    } catch {
      setError("Unable to sign in right now. Please try again.");
    } finally {
      setIsPending(false);
    }
  }

  return (
    <div className="auth-shell">
      <div className="opens">
        <h1 style={{ fontSize: "var(--text-section)" }}>Welcome back.</h1>
        <p className="standfirst" style={{ marginTop: "var(--space-md)" }}>Sign in to read and respond.</p>
      </div>
      <form onSubmit={handleSubmit} noValidate className="well" style={{ marginTop: "var(--space-xl)" }}>
        <div style={{ marginBottom: "var(--space-lg)" }}>
          <label htmlFor="email" className="field-label">Email</label>
          <input id="email" name="email" type="email" autoComplete="email" required className="field" value={email} onChange={(e) => setEmail(e.target.value)} />
        </div>
        <div style={{ marginBottom: "var(--space-lg)" }}>
          <label htmlFor="password" className="field-label">Password</label>
          <input id="password" name="password" type="password" autoComplete="current-password" required className="field" value={password} onChange={(e) => setPassword(e.target.value)} />
        </div>
        {error && <p role="alert" className="field-error" style={{ marginBottom: "var(--space-md)" }}>{error}</p>}
        <button type="submit" disabled={isPending} className="btn" style={{ width: "100%" }}>{isPending ? "Signing in..." : "Sign in"}</button>
      </form>
      {providers.google || providers.github ? (
        <div style={{ marginTop: "var(--space-xl)", display: "flex", flexDirection: "column", gap: "var(--space-xs)" }}>
          {providers.google && <button type="button" className="btn btn--quiet" onClick={() => signIn("google", { callbackUrl })}>Continue with Google</button>}
          {providers.github && <button type="button" className="btn btn--quiet" onClick={() => signIn("github", { callbackUrl })}>Continue with GitHub</button>}
        </div>
      ) : null}
      <p style={{ marginTop: "var(--space-xl)" }}>No account yet? <Link href="/register">Register</Link>.</p>
    </div>
  );
}

