"use client";

import Link from "next/link";
import { useActionState } from "react";

import { Alert } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { FormField } from "@/components/ui/form-field";
import { PasswordInput } from "@/components/ui/password-input";
import { resetPasswordAction } from "@/features/auth/actions/reset-password";

export function ResetPasswordForm({ token }: { token: string }) {
  const [state, action, pending] = useActionState(resetPasswordAction, null);

  if (!token) {
    return (
      <div className="space-y-4">
        <Alert variant="danger" title="This reset link is incomplete">
          The link is missing its reset token. Request a new link to continue.
        </Alert>
        <Button asChild className="w-full">
          <Link href="/forgot-password">Request a new link</Link>
        </Button>
        <p className="text-center text-sm text-muted-foreground">
          <Link className="font-semibold text-brand underline-offset-4 hover:underline" href="/login">
            Back to sign in
          </Link>
        </p>
      </div>
    );
  }

  return (
    <form action={action} className="space-y-4">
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
        <p role="alert" className="text-sm text-danger">
          {state.message}
        </p>
      ) : null}

      <Button type="submit" className="w-full" disabled={pending} aria-busy={pending}>
        {pending ? "Resetting…" : "Reset password"}
      </Button>

      <p className="text-center text-sm text-muted-foreground">
        <Link className="font-semibold text-brand underline-offset-4 hover:underline" href="/forgot-password">
          Request a new link
        </Link>
      </p>
    </form>
  );
}
