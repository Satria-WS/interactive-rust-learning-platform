import { redirect } from "next/navigation";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";

import { Alert } from "@/components/ui/alert";
import { getCurrentSession } from "@/lib/get-current-session";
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
  const session = await getCurrentSession();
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
      <Typography
        component="h1"
        sx={{
          fontSize: "1.5rem",
          lineHeight: "2rem",
          fontWeight: 900,
          letterSpacing: "-0.025em",
          color: "text.primary",
        }}
      >
        Welcome back
      </Typography>
      <Typography
        component="p"
        sx={{
          mt: 1,
          fontSize: "0.875rem",
          lineHeight: "1.25rem",
          color: "text.secondary",
        }}
      >
        Sign in to continue your Rust practice.
      </Typography>

      <Box
        sx={{
          mt: 2.5,
          display: "flex",
          flexDirection: "column",
          gap: 1.5,
        }}
      >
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
      </Box>

      <Box sx={{ mt: 3 }}>
        <LoginForm next={next} providers={getEnabledProviders()} />
      </Box>
    </>
  );
}
