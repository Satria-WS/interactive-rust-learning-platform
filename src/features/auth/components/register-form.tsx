"use client";

import Link from "next/link";
import { useActionState } from "react";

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
    <div className="space-y-5">
      <form action={action} className="space-y-4">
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
          <p className="rounded-lg bg-danger-soft px-3 py-2 text-sm text-danger" role="alert">
            {state.message}
          </p>
        ) : null}

        <Button type="submit" className="w-full" disabled={pending} aria-busy={pending}>
          {pending ? "Creating account…" : "Create account"}
        </Button>

        <p className="text-center text-sm text-muted-foreground">
          Already learning?{" "}
          <Link className="font-semibold text-brand underline-offset-4 hover:underline" href="/login">
            Sign in
          </Link>
        </p>
        <p className="text-center text-xs text-muted-foreground">
          By creating an account you agree to use KaratRust for learning.
        </p>
      </form>
      <OAuthButtons providers={providers} />
    </div>
  );
}
