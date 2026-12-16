"use client";

import { useActionState } from "react";
import Box from "@mui/material/Box";
import Link from "@mui/material/Link";

import NextLink from "@/components/layout/mui-link";
import { Alert } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { FormField } from "@/components/ui/form-field";
import { PasswordInput } from "@/components/ui/password-input";
import { resetPasswordAction } from "@/features/auth/actions/reset-password";

export function ResetPasswordForm({ token }: { token: string }) {
  const [state, action, pending] = useActionState(resetPasswordAction, null);

  if (!token) {
    return (
      <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
        <Alert variant="danger" title="This reset link is incomplete">
          The link is missing its reset token. Request a new link to continue.
        </Alert>
        <Button asChild sx={{ width: "100%" }}>
          <NextLink href="/forgot-password">Request a new link</NextLink>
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
            Back to sign in
          </Link>
        </Box>
      </Box>
    );
  }

  return (
    <Box
      component="form"
      action={action}
      sx={{ display: "flex", flexDirection: "column", gap: 2 }}
    >
      <input type="hidden" name="token" value={token} />

      <FormField
        id="reset-password"
        label="New password"
        required
        hint="At least 8 characters, with a letter and a number."
        error={state?.errors?.newPassword?.[0]}
      >
        {(field) => (
          <PasswordInput
            {...field}
            name="newPassword"
            autoComplete="new-password"
            required
          />
        )}
      </FormField>

      <FormField
        id="reset-confirm-password"
        label="Confirm new password"
        required
        error={state?.errors?.confirmPassword?.[0]}
      >
        {(field) => (
          <PasswordInput
            {...field}
            name="confirmPassword"
            autoComplete="new-password"
            required
          />
        )}
      </FormField>

      {state?.message && !state.success ? (
        <Box
          component="p"
          role="alert"
          sx={{
            m: 0,
            fontSize: "0.875rem",
            lineHeight: "1.25rem",
            color: "error.main",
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
        {pending ? "Resetting…" : "Reset password"}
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
        <Link
          component={NextLink}
          href="/forgot-password"
          underline="hover"
          sx={{
            fontWeight: 600,
            color: "primary.main",
            textUnderlineOffset: 4,
          }}
        >
          Request a new link
        </Link>
      </Box>
    </Box>
  );
}
