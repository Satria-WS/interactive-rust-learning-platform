"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";

import { auth } from "@/lib/auth";
import { registerSchema } from "@/features/auth/schemas/auth-schema";
import type { ActionResponse } from "@/types/action-response";

export async function register(
  _state: ActionResponse | null,
  formData: FormData,
): Promise<ActionResponse> {
  const input = {
    name: String(formData.get("name") ?? ""),
    email: String(formData.get("email") ?? ""),
    password: String(formData.get("password") ?? ""),
  };
  const parsed = registerSchema.safeParse(input);

  if (!parsed.success) {
    return {
      success: false,
      message: "Please correct the highlighted fields.",
      errors: parsed.error.flatten().fieldErrors,
    };
  }

  try {
    await auth.api.signUpEmail({
      body: {
        ...parsed.data,
        callbackURL: "/settings?verified=1",
      },
      headers: await headers(),
    });
  } catch {
    return {
      success: false,
      message: "An account with this email may already exist.",
    };
  }

  redirect("/learn");
}
