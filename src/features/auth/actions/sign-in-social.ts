"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";

import { auth } from "@/lib/auth";
import { getSafeReturnPath } from "@/features/auth/lib/safe-return-path";
import { getEnabledProviders } from "@/features/auth/providers";

export async function signInWithProvider(formData: FormData): Promise<void> {
  const provider = String(formData.get("provider") ?? "");
  if (provider !== "github" && provider !== "google") {
    redirect("/login");
  }

  // A provider that is not configured has no button on the page; reject direct
  // calls instead of letting Better Auth throw and turn the action into a 500.
  if (!getEnabledProviders().includes(provider)) {
    redirect("/login?error=provider_unavailable");
  }

  const callbackURL = getSafeReturnPath(formData.get("next"));

  let result;
  try {
    result = await auth.api.signInSocial({
      body: {
        provider,
        callbackURL,
        errorCallbackURL: "/login",
      },
      headers: await headers(),
    });
  } catch (error) {
    console.error("Could not start social sign-in.", error);
    redirect("/login?error=social_sign_in_failed");
  }

  if (result.url) redirect(result.url);
  redirect("/login");
}
