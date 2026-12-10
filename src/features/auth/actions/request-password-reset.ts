"use server";

import { headers } from "next/headers";

import { auth } from "@/lib/auth";
import { forgotPasswordSchema } from "@/features/auth/schemas/auth-schema";
import type { ActionResponse } from "@/types/action-response";

export async function requestPasswordResetAction(
  _state: ActionResponse | null,
  formData: FormData,
): Promise<ActionResponse> {
  const parsed = forgotPasswordSchema.safeParse({
    email: String(formData.get("email") ?? ""),
  });
  if (!parsed.success) {
    return {
      success: false,
      message: "Please correct the highlighted fields.",
      errors: parsed.error.flatten().fieldErrors,
    };
  }

  try {
    await auth.api.requestPasswordReset({
      body: {
        email: parsed.data.email,
        redirectTo: "/reset-password",
      },
      headers: await headers(),
    });
  } catch (error) {
    console.error("Could not request password reset.", error);
  }

  return {
    success: true,
    message:
      "If an account exists for that email, a reset link has been sent. Check your inbox (or the server console in development).",
  };
}
