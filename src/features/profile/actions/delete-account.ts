"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";

import { auth } from "@/lib/auth";
import { deleteAccountSchema } from "@/features/profile/schemas/profile-schema";
import type { ActionResponse } from "@/types/action-response";

export async function deleteAccount(
  _state: ActionResponse | null,
  formData: FormData,
): Promise<ActionResponse> {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) redirect("/login");

  const parsed = deleteAccountSchema.safeParse({
    password: String(formData.get("password") ?? ""),
  });
  if (!parsed.success) {
    return {
      success: false,
      message: "Please correct the highlighted fields.",
      errors: parsed.error.flatten().fieldErrors,
    };
  }

  try {
    await auth.api.deleteUser({
      body: { password: parsed.data.password },
      headers: await headers(),
    });
  } catch (error) {
    console.error("Could not delete account.", error);
    return {
      success: false,
      message: "Could not delete your account. Check your password.",
    };
  }

  redirect("/");
}
