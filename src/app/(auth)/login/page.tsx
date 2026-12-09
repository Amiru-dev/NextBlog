import { LoginForm } from "./LoginForm";

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{
    callbackUrl?: string | string[];
    error?: string | string[];
  }>;
}) {
  const params = await searchParams;
  const rawCallbackUrl = Array.isArray(params.callbackUrl)
    ? params.callbackUrl[0]
    : params.callbackUrl;

  const callbackUrl =
    rawCallbackUrl &&
      rawCallbackUrl.startsWith("/") &&
      !rawCallbackUrl.startsWith("//") &&
      rawCallbackUrl !== "/login" &&
      rawCallbackUrl !== "/register"
      ? rawCallbackUrl
      : "/admin";

  const rawError = Array.isArray(params.error) ? params.error[0] : params.error;

  const providers = {
    google: Boolean(
      process.env.AUTH_GOOGLE_ID && process.env.AUTH_GOOGLE_SECRET
    ),
    github: Boolean(
      process.env.AUTH_GITHUB_ID && process.env.AUTH_GITHUB_SECRET
    ),
  };

  return (
    <LoginForm
      providers={providers}
      callbackUrl={callbackUrl}
      initialError={rawError ? "Sign in failed. Please try again." : ""}
    />
  );
}
