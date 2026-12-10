"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";

import { auth } from "@/lib/auth";
import { resetPasswordSchema } from "@/features/auth/schemas/auth-schema";
import type { ActionResponse } from "@/types/action-response";

export async function resetPasswordAction(
  _state: ActionResponse | null,
  formData: FormData,
): Promise<ActionResponse> {
  const parsed = resetPasswordSchema.safeParse({
    token: String(formData.get("token") ?? ""),
    newPassword: String(formData.get("newPassword") ?? ""),
    confirmPassword: String(formData.get("confirmPassword") ?? ""),
  });
  if (!parsed.success) {
    return {
      success: false,
      message: "Please correct the highlighted fields.",
      errors: parsed.error.flatten().fieldErrors,
    };
  }

  try {
    await auth.api.resetPassword({
      body: {
        newPassword: parsed.data.newPassword,
        token: parsed.data.token,
      },
      headers: await headers(),
    });
  } catch (error) {
    console.error("Could not reset password.", error);
    return {
      success: false,
      message: "This reset link is invalid or expired. Request a new one.",
    };
  }

  redirect("/login?reset=1");
}
