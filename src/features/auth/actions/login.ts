"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";

import { auth } from "@/lib/auth";
import { loginSchema } from "@/features/auth/schemas/auth-schema";
import type { ActionResponse } from "@/types/action-response";

function getSafeReturnPath(value: FormDataEntryValue | null): string {
  if (
    typeof value !== "string" ||
    !value.startsWith("/") ||
    value.startsWith("//") ||
    value.includes("\\")
  ) {
    return "/learn";
  }

  const url = new URL(value, "http://localhost");
  return url.origin === "http://localhost"
    ? `${url.pathname}${url.search}${url.hash}`
    : "/learn";
}

export async function login(
  _state: ActionResponse | null,
  formData: FormData,
): Promise<ActionResponse> {
  const input = {
    email: String(formData.get("email") ?? ""),
    password: String(formData.get("password") ?? ""),
  };
  const parsed = loginSchema.safeParse(input);

  if (!parsed.success) {
    return {
      success: false,
      message: "Please correct the highlighted fields.",
      errors: parsed.error.flatten().fieldErrors,
    };
  }

  try {
    await auth.api.signInEmail({
      body: {
        ...parsed.data,
        // Always issue a persistent session cookie so a dev-server restart
        // (or a normal browser restart) does not sign the learner out.
        rememberMe: true,
      },
      headers: await headers(),
    });
  } catch {
    return {
      success: false,
      message: "Invalid email or password.",
    };
  }

  redirect(getSafeReturnPath(formData.get("next")));
}
