"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { headers } from "next/headers";

import { auth } from "@/lib/auth";
import { db } from "@/lib/db";
import { revalidateLearnerSurfaces } from "@/lib/revalidate";
import { deleteLessonSchema } from "@/features/admin-studio/schemas/admin-curriculum-schema";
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

  const parsed = deleteLessonSchema.safeParse({
    id: String(formData.get("id") ?? ""),
  });
  if (!parsed.success) {
    return {
      success: false,
      message: "Please correct the highlighted fields.",
      errors: parsed.error.flatten().fieldErrors,
    };
  }

  const lesson = await db.lesson.findUnique({
    where: { id: parsed.data.id },
    select: { slug: true },
  });
  if (!lesson) {
    return { success: false, message: "Lesson not found." };
  }

  await db.lesson.delete({ where: { id: parsed.data.id } });
  revalidatePath("/admin/courses");
  revalidatePath("/learn");
  revalidatePath(`/workspace/${lesson.slug}`);
  revalidateLearnerSurfaces(lesson.slug);
  return {
    success: true,
    message: "Lesson deleted.",
  };
}