"use client";

import Link from "next/link";
import { useActionState } from "react";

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
    <div className="space-y-5">
      <form action={action} className="space-y-4">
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

        <div>
          <div className="mb-1.5 flex items-center justify-between gap-2">
            <label
              htmlFor="login-password"
              className="text-sm font-semibold leading-none text-foreground"
            >
              Password <span className="text-danger" aria-hidden="true">*</span>
            </label>
            <Link
              href="/forgot-password"
              className="text-xs font-semibold text-brand underline-offset-4 hover:underline"
            >
              Forgot password?
            </Link>
          </div>
          <PasswordInput
            id="login-password"
            name="password"
            autoComplete="current-password"
            required
            aria-invalid={Boolean(state?.errors?.password?.[0])}
          />
          {state?.errors?.password?.[0] ? (
            <p className="mt-1 text-sm text-danger" role="alert">
              {state.errors.password[0]}
            </p>
          ) : null}
        </div>

        {state?.success === false && state.message ? (
          <p className="rounded-lg bg-danger-soft px-3 py-2 text-sm text-danger" role="alert">
            {state.message}
          </p>
        ) : null}

        <Button type="submit" className="w-full" disabled={pending} aria-busy={pending}>
          {pending ? "Signing in…" : "Sign in"}
        </Button>

        <p className="text-center text-sm text-muted-foreground">
          New to KaratRust?{" "}
          <Link className="font-semibold text-brand underline-offset-4 hover:underline" href="/register">
            Create an account
          </Link>
        </p>
      </form>
      <OAuthButtons providers={providers} next={next} />
    </div>
  );
}
