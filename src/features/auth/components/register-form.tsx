"use client";

import { useActionState } from "react";
import Box from "@mui/material/Box";
import Link from "@mui/material/Link";

import NextLink from "@/components/layout/mui-link";
import { Button } from "@/components/ui/button";
import { FormField } from "@/components/ui/form-field";
import { Input } from "@/components/ui/input";
import { PasswordInput } from "@/components/ui/password-input";
import { register } from "@/features/auth/actions/register";
import OAuthButtons from "@/features/auth/components/oauth-buttons";
import type { OAuthProvider } from "@/features/auth/providers";

export function RegisterForm({ providers }: { providers: OAuthProvider[] }) {
  const [state, action, pending] = useActionState(register, null);

  return (
    <Box sx={{ display: "flex", flexDirection: "column", gap: 2.5 }}>
      <Box
        component="form"
        action={action}
        sx={{ display: "flex", flexDirection: "column", gap: 2 }}
      >
        <FormField
          id="register-name"
          label="Name"
          required
          error={state?.errors?.name?.[0]}
        >
          {(field) => (
            <Input {...field} name="name" autoComplete="name" required />
          )}
        </FormField>

        <FormField
          id="register-email"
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

        <FormField
          id="register-password"
          label="Password"
          required
          hint="At least 8 characters, with a letter and a number."
          error={state?.errors?.password?.[0]}
        >
          {(field) => (
            <PasswordInput
              {...field}
              name="password"
              autoComplete="new-password"
              required
            />
          )}
        </FormField>

        {state?.success === false && state.message ? (
          <Box
            component="p"
            role="alert"
            sx={{
              m: 0,
              borderRadius: "0.5rem",
              backgroundColor: "dangerSoft",
              px: 1.5,
              py: 1,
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
          {pending ? "Creating account…" : "Create account"}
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
          Already learning?{" "}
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
        <Box
          component="p"
          sx={{
            m: 0,
            textAlign: "center",
            fontSize: "0.75rem",
            lineHeight: "1rem",
            color: "text.secondary",
          }}
        >
          By creating an account you agree to use KaratRust for learning.
        </Box>
      </Box>
      <OAuthButtons providers={providers} />
    </Box>
  );
}
