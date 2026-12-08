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
    <div className="min-h-screen flex items-center justify-center p-8">
      <div className="max-w-md w-full">
        <h1 className="text-3xl font-bold mb-6">Login</h1>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="email" className="block mb-2">
              Email
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              className="w-full p-2 border rounded"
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
              className="w-full p-2 border rounded"
              autoComplete="current-password"
              required
            />
          </div>
          {error && <p className="text-red-500">{error}</p>}
          <button
            type="submit"
            disabled={isPending}
            className="w-full p-2 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:opacity-50"
          >
            {isPending ? "Signing in..." : "Sign In"}
          </button>
        </form>

        {(providers.google || providers.github) && (
          <div className="mt-4 space-y-2">
            {providers.google && (
              <button
                type="button"
                onClick={() => signIn("google", { callbackUrl })}
                className="w-full p-2 border rounded hover:bg-gray-50"
              >
                Sign in with Google
              </button>
            )}
            {providers.github && (
              <button
                type="button"
                onClick={() => signIn("github", { callbackUrl })}
                className="w-full p-2 border rounded hover:bg-gray-50"
              >
                Sign in with GitHub
              </button>
            )}
          </div>
        )}

        <p className="mt-4">
          Don&apos;t have an account?{" "}
          <Link href="/register" className="text-blue-600">
            Register
          </Link>
        </p>
      </div>
    </div>
  );
}
