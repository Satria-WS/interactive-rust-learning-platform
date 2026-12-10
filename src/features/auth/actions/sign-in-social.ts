"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";

import { auth } from "@/lib/auth";
import { getSafeReturnPath } from "@/features/auth/lib/safe-return-path";

const allowedProviders = new Set(["github", "google"]);

export async function signInWithProvider(formData: FormData): Promise<void> {
  const provider = String(formData.get("provider") ?? "");
  if (!allowedProviders.has(provider)) {
    redirect("/login");
  }

  const callbackURL = getSafeReturnPath(formData.get("next"));

  const result = await auth.api.signInSocial({
    body: {
      provider,
      callbackURL,
      errorCallbackURL: "/login",
    },
    headers: await headers(),
  });

  if (result.url) redirect(result.url);
  redirect("/login");
}
