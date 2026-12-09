"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { headers } from "next/headers";

import { auth } from "@/lib/auth";
import { db } from "@/lib/db";
import type { ActionResponse } from "@/types/action-response";

export async function deleteLesson(
  _state: ActionResponse | null,
  formData: FormData,
): Promise<ActionResponse> {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) redirect("/login");

  if (session.user.role !== "ADMIN") {
    return {
      success: false,
      message: "Admin access required.",
    };
  }

  const id = String(formData.get("id") ?? "");
  if (!id) {
    return {
      success: false,
      message: "Lesson id is required.",
    };
  }

  try {
    await db.lesson.delete({ where: { id } });
    revalidatePath("/learn");
    return {
      success: true,
      message: "Lesson deleted.",
    };
  } catch {
    return {
      success: false,
      message: "Failed to delete lesson.",
    };
  }
}