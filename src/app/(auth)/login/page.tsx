import { headers } from "next/headers";
import { redirect } from "next/navigation";

import { Alert } from "@/components/ui/alert";
import { auth } from "@/lib/auth";
import { LoginForm } from "@/features/auth/components/login-form";
import { getSafeReturnPath } from "@/features/auth/lib/safe-return-path";
import { getEnabledProviders } from "@/features/auth/providers";

export const instant = false;

export const metadata = {
  title: "Sign in",
};

const OAUTH_ERRORS: Record<string, string> = {
  access_denied: "The sign-in provider cancelled the request.",
  OAuthAccountNotLinked:
    "That email is already registered with a password. Sign in with your email and password instead.",
  default: "Social sign-in failed. Please try again or use your email.",
};

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{
    next?: string | string[];
    reset?: string | string[];
    verified?: string | string[];
    signedOut?: string | string[];
    error?: string | string[];
  }>;
}) {
  const session = await auth.api.getSession({ headers: await headers() });
  const params = await searchParams;
  const next = typeof params.next === "string" ? params.next : undefined;

  if (session) {
    const target = getSafeReturnPath(next);
    redirect(/^\/(login|register)([?#]|$)/.test(target) ? "/learn" : target);
  }

  const reset = params.reset === "1";
  const verified = params.verified === "1";
  const signedOut = params.signedOut === "1";
  const errorCode = typeof params.error === "string" ? params.error : "";
  const oauthError = errorCode
    ? (OAUTH_ERRORS[errorCode] ?? OAUTH_ERRORS.default)
    : "";

  return (
    <>
      <h1 className="text-2xl font-black tracking-tight text-foreground">
        Welcome back
      </h1>
      <p className="mt-2 text-sm text-muted-foreground">
        Sign in to continue your Rust practice.
      </p>

      <div className="mt-5 space-y-3">
        {reset ? (
          <Alert variant="success">
            Password reset. Sign in with your new password.
          </Alert>
        ) : null}
        {verified ? (
          <Alert variant="success">
            Email verified. Your account is fully secured.
          </Alert>
        ) : null}
        {signedOut ? (
          <Alert variant="info">You have been signed out.</Alert>
        ) : null}
        {oauthError ? <Alert variant="danger">{oauthError}</Alert> : null}
      </div>

      <div className="mt-6">
        <LoginForm next={next} providers={getEnabledProviders()} />
      </div>
    </>
  );
}
