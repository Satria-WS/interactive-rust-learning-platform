"use client";

import Link from "next/link";
import { useActionState } from "react";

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
    <form action={action} className="space-y-4">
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
        <p className="rounded-lg bg-surface-muted px-3 py-2 text-xs text-muted-foreground">
          Development mode: without an email provider, the reset link is printed
          in the server console.
        </p>
      ) : null}

      {state?.message ? (
        <p
          role="status"
          className={
            state.success ? "text-sm text-success" : "text-sm text-danger"
          }
        >
          {state.message}
        </p>
      ) : null}

      <Button type="submit" className="w-full" disabled={pending} aria-busy={pending}>
        {pending ? "Sending…" : "Send reset link"}
      </Button>

      <p className="text-center text-sm text-muted-foreground">
        Remembered it?{" "}
        <Link className="font-semibold text-brand underline-offset-4 hover:underline" href="/login">
          Sign in
        </Link>
      </p>
    </form>
  );
}
