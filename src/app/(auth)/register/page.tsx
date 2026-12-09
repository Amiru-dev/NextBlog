"use client";

import Link from "next/link";
import { useState } from "react";

export default function RegisterPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [isPending, setIsPending] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setIsPending(true);
    try {
      const response = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password }),
      });
      if (response.ok) {
        setSuccess(true);
      } else {
        const data = await response.json();
        setError(data.error || "Registration failed");
      }
    } catch {
      setError("An error occurred");
    } finally {
      setIsPending(false);
    }
  }

  if (success) {
    return (
      <div className="auth-shell">
        <div className="opens">
          <h1 style={{ fontSize: "var(--text-section)" }}>Welcome to NextBlog.</h1>
          <p className="standfirst" style={{ marginTop: "var(--space-md)" }}>Your account is ready. Sign in to read and respond.</p>
        </div>
        <p style={{ marginTop: "var(--space-xl)" }}><Link href="/login" className="btn">Continue to sign in</Link></p>
      </div>
    );
  }

  return (
    <div className="auth-shell">
      <div className="opens">
        <h1 style={{ fontSize: "var(--text-section)" }}>Create your account.</h1>
        <p className="standfirst" style={{ marginTop: "var(--space-md)" }}>A good story reads even better shared.</p>
      </div>
      <form onSubmit={handleSubmit} noValidate className="well" style={{ marginTop: "var(--space-xl)" }}>
        <div style={{ marginBottom: "var(--space-lg)" }}>
          <label htmlFor="name" className="field-label">Name</label>
          <input id="name" name="name" type="text" autoComplete="name" maxLength={191} required className="field" value={name} onChange={(e) => setName(e.target.value)} />
        </div>
        <div style={{ marginBottom: "var(--space-lg)" }}>
          <label htmlFor="email" className="field-label">Email</label>
          <input id="email" name="email" type="email" autoComplete="email" required className="field" value={email} onChange={(e) => setEmail(e.target.value)} />
        </div>
        <div style={{ marginBottom: "var(--space-lg)" }}>
          <label htmlFor="password" className="field-label">Password</label>
          <input id="password" name="password" type="password" autoComplete="new-password" minLength={8} maxLength={72} required className="field" value={password} onChange={(e) => setPassword(e.target.value)} />
        </div>
        {error && <p role="alert" className="field-error" style={{ marginBottom: "var(--space-md)" }}>{error}</p>}
        <button type="submit" disabled={isPending} className="btn" style={{ width: "100%" }}>{isPending ? "Creating account..." : "Register"}</button>
      </form>
      <p style={{ marginTop: "var(--space-xl)" }}>Already have an account? <Link href="/login">Sign in</Link>.</p>
    </div>
  );
}

