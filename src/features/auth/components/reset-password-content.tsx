"use client";

import Typography from "@mui/material/Typography";
import { useSearchParams } from "next/navigation";

import { ResetPasswordForm } from "@/features/auth/components/reset-password-form";

/**
 * Reads the reset token from the URL on the client so the secret never enters
 * the server-rendered, cacheable document or its RSC payload.
 */
export function ResetPasswordContent() {
  const tokenValues = useSearchParams().getAll("token");
  const token = tokenValues.length === 1 ? tokenValues[0] : "";

  return (
    <>
      <Typography
        component="p"
        sx={{
          mb: 3,
          mt: 1,
          fontSize: "0.875rem",
          lineHeight: "1.25rem",
          color: "text.secondary",
        }}
      >
        {token
          ? "Enter and confirm your new password."
          : "This reset link is missing a token. Request a new link."}
      </Typography>
      <ResetPasswordForm token={token} />
    </>
  );
}
