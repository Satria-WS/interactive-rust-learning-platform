"use client";

import Link from "next/link";
import { useActionState } from "react";

import { login } from "@/features/auth/actions/login";

export function LoginForm({ next }: { next?: string }) {
  const [state, action, pending] = useActionState(login, null);

  return (
    <form action={action} className="space-y-5">
      {next && <input type="hidden" name="next" value={next} />}
      <div>
        <label htmlFor="email" className="mb-2 block text-sm font-medium">Email</label>
        <input id="email" name="email" type="email" required className="w-full rounded-lg border border-zinc-300 px-3 py-2" />
        {state?.errors?.email && <p className="mt-1 text-sm text-red-600">{state.errors.email[0]}</p>}
      </div>
      <div>
        <label htmlFor="password" className="mb-2 block text-sm font-medium">Password</label>
        <input id="password" name="password" type="password" required className="w-full rounded-lg border border-zinc-300 px-3 py-2" />
        {state?.errors?.password && <p className="mt-1 text-sm text-red-600">{state.errors.password[0]}</p>}
      </div>
      {state?.success === false && <p className="text-sm text-red-600">{state.message}</p>}
      <button disabled={pending} className="w-full rounded-lg bg-orange-600 px-4 py-2.5 font-semibold text-white disabled:opacity-60">
        {pending ? "Signing in..." : "Sign in"}
      </button>
      <p className="text-center text-sm text-zinc-600">
        New to KaratRust? <Link className="font-semibold text-orange-700" href="/register">Create an account</Link>
      </p>
    </form>
  );
}
