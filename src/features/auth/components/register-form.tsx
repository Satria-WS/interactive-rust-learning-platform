"use client";

import Link from "next/link";
import { useActionState } from "react";

import { register } from "@/features/auth/actions/register";
import OAuthButtons from "@/features/auth/components/oauth-buttons";
import type { OAuthProvider } from "@/features/auth/providers";

export function RegisterForm({ providers }: { providers: OAuthProvider[] }) {
  const [state, action, pending] = useActionState(register, null);

  return (
    <div className="space-y-5">
      <form action={action} className="space-y-5">
        <div>
          <label htmlFor="name" className="mb-2 block text-sm font-medium">
            Name
          </label>
          <input
            id="name"
            name="name"
            required
            className="w-full rounded-lg border border-zinc-300 px-3 py-2"
          />
          {state?.errors?.name && (
            <p className="mt-1 text-sm text-red-600">{state.errors.name[0]}</p>
          )}
        </div>
        <div>
          <label htmlFor="email" className="mb-2 block text-sm font-medium">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            className="w-full rounded-lg border border-zinc-300 px-3 py-2"
          />
          {state?.errors?.email && (
            <p className="mt-1 text-sm text-red-600">{state.errors.email[0]}</p>
          )}
        </div>
        <div>
          <label htmlFor="password" className="mb-2 block text-sm font-medium">
            Password
          </label>
          <input
            id="password"
            name="password"
            type="password"
            required
            className="w-full rounded-lg border border-zinc-300 px-3 py-2"
          />
          {state?.errors?.password && (
            <p className="mt-1 text-sm text-red-600">
              {state.errors.password[0]}
            </p>
          )}
        </div>
        {state?.success === false && (
          <p className="text-sm text-red-600">{state.message}</p>
        )}
        <button
          disabled={pending}
          className="w-full rounded-lg bg-orange-600 px-4 py-2.5 font-semibold text-white disabled:opacity-60"
        >
          {pending ? "Creating account..." : "Create account"}
        </button>
        <p className="text-center text-sm text-zinc-600">
          Already learning?{" "}
          <Link className="font-semibold text-orange-700" href="/login">
            Sign in
          </Link>
        </p>
      </form>
      <OAuthButtons providers={providers} />
    </div>
  );
}
