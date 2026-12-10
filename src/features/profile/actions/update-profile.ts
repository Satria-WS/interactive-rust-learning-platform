"use server";

import { revalidatePath } from "next/cache";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

import { auth } from "@/lib/auth";
import { updateProfileSchema } from "@/features/profile/schemas/profile-schema";
import type { ActionResponse } from "@/types/action-response";

export async function updateProfile(
  _state: ActionResponse | null,
  formData: FormData,
): Promise<ActionResponse> {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) redirect("/login");

  const parsed = updateProfileSchema.safeParse({
    name: String(formData.get("name") ?? ""),
  });
  if (!parsed.success) {
    return {
      success: false,
      message: "Please correct the highlighted fields.",
      errors: parsed.error.flatten().fieldErrors,
    };
  }

  try {
    await auth.api.updateUser({
      body: { name: parsed.data.name },
      headers: await headers(),
    });
  } catch (error) {
    console.error("Could not update profile.", error);
    return { success: false, message: "Could not update your profile." };
  }

  revalidatePath("/profile");
  revalidatePath("/settings");
  return { success: true, message: "Profile updated." };
}
