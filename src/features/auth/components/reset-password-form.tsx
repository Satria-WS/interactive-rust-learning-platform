"use client";

import Link from "next/link";
import { useActionState } from "react";

import { resetPasswordAction } from "@/features/auth/actions/reset-password";

export function ResetPasswordForm({ token }: { token: string }) {
  const [state, action, pending] = useActionState(resetPasswordAction, null);

  return (
    <form action={action} className="space-y-5">
      <input type="hidden" name="token" value={token} />
      <div>
        <label htmlFor="newPassword" className="mb-2 block text-sm font-medium">
          New password
        </label>
        <input
          id="newPassword"
          name="newPassword"
          type="password"
          required
          className="w-full rounded-lg border border-zinc-300 px-3 py-2"
        />
        {state?.errors?.newPassword && (
          <p className="mt-1 text-sm text-red-600">
            {state.errors.newPassword[0]}
          </p>
        )}
      </div>
      <div>
        <label
          htmlFor="confirmPassword"
          className="mb-2 block text-sm font-medium"
        >
          Confirm new password
        </label>
        <input
          id="confirmPassword"
          name="confirmPassword"
          type="password"
          required
          className="w-full rounded-lg border border-zinc-300 px-3 py-2"
        />
        {state?.errors?.confirmPassword && (
          <p className="mt-1 text-sm text-red-600">
            {state.errors.confirmPassword[0]}
          </p>
        )}
      </div>
      {state?.message && !state.success && (
        <p role="status" className="text-sm text-red-600">
          {state.message}
        </p>
      )}
      <button
        disabled={pending || !token}
        className="w-full rounded-lg bg-orange-600 px-4 py-2.5 font-semibold text-white disabled:opacity-60"
      >
        {pending ? "Resetting..." : "Reset password"}
      </button>
      <p className="text-center text-sm text-zinc-600">
        <Link className="font-semibold text-orange-700" href="/forgot-password">
          Request a new link
        </Link>
      </p>
    </form>
  );
}
