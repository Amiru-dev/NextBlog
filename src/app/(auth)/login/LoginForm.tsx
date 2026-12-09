"use client";

import Link from "next/link";
import { signIn } from "next-auth/react";
import { useState } from "react";

type OAuthProviders = {
  google: boolean;
  github: boolean;
};

type LoginFormProps = {
  providers: OAuthProviders;
  callbackUrl: string;
  initialError?: string;
};

export function LoginForm({
  providers,
  callbackUrl,
  initialError = "",
}: LoginFormProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(initialError);
  const [isPending, setIsPending] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setIsPending(true);

    try {
      const result = await signIn("credentials", {
        email,
        password,
        redirect: false,
        callbackUrl,
      });

      if (!result || result.error) {
        setError("Invalid credentials");
        return;
      }

      window.location.href = callbackUrl;
    } catch {
      setError("Unable to sign in right now. Please try again.");
    } finally {
      setIsPending(false);
    }
  }

  return (
    <main style={{ display: "grid", minHeight: "calc(100vh - 145px)", placeItems: "center", padding: "48px 18px" }}>
      <div style={{ width: "100%", maxWidth: 430 }}>
        <Link href="/" className="brand-mark" style={{ marginBottom: 32 }}><span className="brand-icon" aria-hidden="true">✳</span><span>nocturne<span className="gradient-text">.</span></span></Link>
        <section className="panel">
          <div className="eyebrow"><span className="eyebrow-dot" /> Come on in</div>
          <h1 className="section-heading" style={{ margin: "13px 0 7px", fontSize: 30 }}>Welcome back.</h1>
          <p style={{ margin: "0 0 26px", color: "#a09faf", fontSize: 13 }}>Your next good read is waiting.</p>
          <form onSubmit={handleSubmit} className="space-y-4">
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
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                className="field-input"
                autoComplete="current-password"
                required
              />
            </div>
            {error && <p role="alert" style={{ color: "#fca5a5", fontSize: 13 }}>{error}</p>}
            <button
              type="submit"
              disabled={isPending}
              className="gradient-button"
              style={{ width: "100%" }}
            >
              {isPending ? "Signing in..." : "Sign In"}
            </button>
          </form>

          {(providers.google || providers.github) && (
            <div style={{ marginTop: 23, paddingTop: 20, borderTop: "1px solid var(--line)" }}>
              {providers.google && (
                <button
                  type="button"
                  onClick={() => signIn("google", { callbackUrl })}
                  className="status-pill"
                  style={{ width: "100%", justifyContent: "center", padding: 12, background: "rgba(255,255,255,.025)", cursor: "pointer" }}
                >
                  Sign in with Google
                </button>
              )}
              {providers.github && (
                <button
                  type="button"
                  onClick={() => signIn("github", { callbackUrl })}
                  className="status-pill"
                  style={{ width: "100%", justifyContent: "center", padding: 12, background: "rgba(255,255,255,.025)", cursor: "pointer" }}
                >
                  Sign in with GitHub
                </button>
              )}
            </div>
          )}

          <p style={{ margin: "22px 0 0", color: "#a09faf", fontSize: 12, textAlign: "center" }}>
            Don&apos;t have an account?{" "}
            <Link href="/register" className="text-link" style={{ color: "#bba9ff" }}>
              Register
            </Link>
          </p>
        </section>
      </div>
    </main>
  );
}
