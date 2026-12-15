"use server";

import { revalidatePath } from "next/cache";

import { requireCurrentSession } from "@/lib/get-current-session";
import { db } from "@/lib/db";
import { invalidateCurriculumCaches, revalidateLearnerSurfaces } from "@/lib/revalidate";
import { deleteLessonSchema } from "@/features/admin-studio/schemas/admin-curriculum-schema";
import type { ActionResponse } from "@/types/action-response";

export async function deleteLesson(
  _state: ActionResponse | null,
  formData: FormData,
): Promise<ActionResponse> {
  const session = await requireCurrentSession();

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
  invalidateCurriculumCaches();
  return {
    success: true,
    message: "Lesson deleted.",
  };
}