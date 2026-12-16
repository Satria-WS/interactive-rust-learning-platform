"use client";

import { useActionState } from "react";
import Box from "@mui/material/Box";
import Link from "@mui/material/Link";

import NextLink from "@/components/layout/mui-link";
import { Button } from "@/components/ui/button";
import { FormField } from "@/components/ui/form-field";
import { Input } from "@/components/ui/input";
import { PasswordInput } from "@/components/ui/password-input";
import { login } from "@/features/auth/actions/login";
import OAuthButtons from "@/features/auth/components/oauth-buttons";
import type { OAuthProvider } from "@/features/auth/providers";

export function LoginForm({
  next,
  providers,
}: {
  next?: string;
  providers: OAuthProvider[];
}) {
  const [state, action, pending] = useActionState(login, null);

  return (
    <Box sx={{ display: "flex", flexDirection: "column", gap: 2.5 }}>
      <Box
        component="form"
        action={action}
        sx={{ display: "flex", flexDirection: "column", gap: 2 }}
      >
        {next && <input type="hidden" name="next" value={next} />}
        <FormField
          id="login-email"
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

        <Box>
          <Box
            sx={{
              mb: 0.75,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 1,
            }}
          >
            <Box
              component="label"
              htmlFor="login-password"
              sx={{
                fontSize: "0.875rem",
                lineHeight: 1,
                fontWeight: 600,
                color: "text.primary",
              }}
            >
              Password{" "}
              <Box
                component="span"
                aria-hidden="true"
                sx={{ color: "error.main" }}
              >
                *
              </Box>
            </Box>
            <Link
              component={NextLink}
              href="/forgot-password"
              underline="hover"
              sx={{
                fontSize: "0.75rem",
                lineHeight: "1rem",
                fontWeight: 600,
                color: "primary.main",
                textUnderlineOffset: 4,
              }}
            >
              Forgot password?
            </Link>
          </Box>
          <PasswordInput
            id="login-password"
            name="password"
            autoComplete="current-password"
            required
            aria-invalid={Boolean(state?.errors?.password?.[0])}
          />
          {state?.errors?.password?.[0] ? (
            <Box
              component="p"
              role="alert"
              sx={{
                m: 0,
                mt: 1,
                fontSize: "0.875rem",
                lineHeight: "1.25rem",
                color: "error.main",
              }}
            >
              {state.errors.password[0]}
            </Box>
          ) : null}
        </Box>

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
          {pending ? "Signing in…" : "Sign in"}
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
          New to KaratRust?{" "}
          <Link
            component={NextLink}
            href="/register"
            underline="hover"
            sx={{
              fontWeight: 600,
              color: "primary.main",
              textUnderlineOffset: 4,
            }}
          >
            Create an account
          </Link>
        </Box>
      </Box>
      <OAuthButtons providers={providers} next={next} />
    </Box>
  );
}
