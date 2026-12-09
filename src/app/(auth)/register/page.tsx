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
      <main style={{ display: "grid", minHeight: "100vh", placeItems: "center", padding: 20 }}><section className="panel" style={{ width: "100%", maxWidth: 430 }}><div className="eyebrow"><span className="eyebrow-dot" /> You&apos;re in</div><h1 className="section-heading" style={{ margin: "15px 0 10px" }}>Welcome to the community.</h1><p style={{ color: "#a09faf", fontSize: 13 }}>Your account is ready. Find a comfortable corner and settle into a good story.</p><Link className="gradient-button" style={{ marginTop: 11 }} href="/login">Continue to sign in <span aria-hidden="true">→</span></Link></section></main>
    );
  }

  return (
    <main style={{ display: "grid", minHeight: "calc(100vh - 20px)", placeItems: "center", padding: "40px 18px" }}>
      <section className="panel" style={{ width: "100%", maxWidth: 430 }}>
        <div style={{ marginBottom: 26 }}><Link href="/" className="brand-mark"><span className="brand-icon" aria-hidden="true">✳</span><span>NextBlog<span className="gradient-text">.</span></span></Link></div>
        <div className="eyebrow"><span className="eyebrow-dot" /> Pull up a chair</div>
        <h1 className="section-heading" style={{ margin: "13px 0 7px", fontSize: 30 }}>Find your community.</h1>
        <p style={{ margin: "0 0 25px", color: "#a09faf", fontSize: 13 }}>A good story reads even better shared.</p>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="name" className="block mb-2">
              Name
            </label>
            <input
              id="name"
              name="name"
              type="text"
              value={name}
              onChange={(event) => setName(event.target.value)}
              className="field-input"
              autoComplete="name"
              maxLength={191}
              required
            />
          </div>
          <div>
            <label htmlFor="email" className="block mb-2">
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              className="field-input"
              autoComplete="email"
              required
            />
          </div>
          <div>
            <label htmlFor="password" className="block mb-2">
              Password
            </label>
            <input
              id="password"
              name="password"
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              className="field-input"
              autoComplete="new-password"
              required
              minLength={8}
              maxLength={72}
            />
          </div>
          {error && <p role="alert" style={{ color: "#fca5a5", fontSize: 13 }}>{error}</p>}
          <button
            type="submit"
            disabled={isPending}
            className="gradient-button"
            style={{ width: "100%" }}
          >
            {isPending ? "Creating account..." : "Register"}
          </button>
        </form>

        <p style={{ margin: "22px 0 0", color: "#a09faf", fontSize: 12, textAlign: "center" }}>
          Already have an account?{" "}
          <Link href="/login" className="text-link" style={{ color: "#bba9ff" }}>
            Login
          </Link>
        </p>
      </section>
    </main>
  );
}
