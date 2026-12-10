import { headers } from "next/headers";
import { redirect } from "next/navigation";

import { auth } from "@/lib/auth";
import { RegisterForm } from "@/features/auth/components/register-form";
import { getEnabledProviders } from "@/features/auth/providers";

export const instant = false;

export const metadata = {
  title: "Create account",
};

export default async function RegisterPage() {
  const session = await auth.api.getSession({ headers: await headers() });
  if (session) redirect("/learn");

  return (
    <>
      <h1 className="text-2xl font-black tracking-tight text-foreground">
        Create your account
      </h1>
      <p className="mt-2 text-sm text-muted-foreground">
        Start with the Rust fundamentals and track your progress.
      </p>
      <div className="mt-6">
        <RegisterForm providers={getEnabledProviders()} />
      </div>
    </>
  );
}
