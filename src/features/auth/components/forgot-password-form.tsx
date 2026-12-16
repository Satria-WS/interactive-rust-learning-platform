"use client";

import { useActionState } from "react";
import Box from "@mui/material/Box";
import Link from "@mui/material/Link";

import NextLink from "@/components/layout/mui-link";
import { Button } from "@/components/ui/button";
import { FormField } from "@/components/ui/form-field";
import { Input } from "@/components/ui/input";
import { requestPasswordResetAction } from "@/features/auth/actions/request-password-reset";

export function ForgotPasswordForm({ devHint = false }: { devHint?: boolean }) {
  const [state, action, pending] = useActionState(
    requestPasswordResetAction,
    null,
  );

  return (
    <Box
      component="form"
      action={action}
      sx={{ display: "flex", flexDirection: "column", gap: 2 }}
    >
      <FormField
        id="forgot-email"
        label="Email"
        required
        error={state?.errors?.email?.[0]}
      >
        {(field) => (
          <Input
            {...field}
            name="email"
            type="email"
            autoComplete="email"
            required
          />
        )}
      </FormField>

      {devHint ? (
        <Box
          component="p"
          sx={{
            m: 0,
            borderRadius: "0.5rem",
            backgroundColor: "surfaceMuted",
            px: 1.5,
            py: 1,
            fontSize: "0.75rem",
            lineHeight: "1rem",
            color: "text.secondary",
          }}
        >
          Development mode: without an email provider, the reset link is printed
          in the server console.
        </Box>
      ) : null}

      {state?.message ? (
        <Box
          component="p"
          role="status"
          sx={{
            m: 0,
            fontSize: "0.875rem",
            lineHeight: "1.25rem",
            color: state.success ? "success.main" : "error.main",
          }}
        >
          {state.message}
        </Box>
      ) : null}

      <Button
        type="submit"
        sx={{ width: "100%" }}
        disabled={pending}
        aria-busy={pending}
      >
        {pending ? "Sending…" : "Send reset link"}
      </Button>

      <Box
        component="p"
        sx={{
          m: 0,
          textAlign: "center",
          fontSize: "0.875rem",
          lineHeight: "1.25rem",
          color: "text.secondary",
        }}
      >
        Remembered it?{" "}
        <Link
          component={NextLink}
          href="/login"
          underline="hover"
          sx={{
            fontWeight: 600,
            color: "primary.main",
            textUnderlineOffset: 4,
          }}
        >
          Sign in
        </Link>
      </Box>
    </Box>
  );
}
