"use server";

import { revalidatePath } from "next/cache";

import { requireCurrentSession } from "@/lib/get-current-session";
import { db } from "@/lib/db";
import { invalidateCurriculumCaches, revalidateLearnerSurfaces } from "@/lib/revalidate";
import { updateCourseSchema } from "@/features/admin-studio/schemas/admin-curriculum-schema";
import type { ActionResponse } from "@/types/action-response";

export async function updateCourse(
  _state: ActionResponse | null,
  formData: FormData,
): Promise<ActionResponse> {
  const session = await requireCurrentSession();

  if (session.user.role !== "ADMIN") {
    return { success: false, message: "Admin access required." };
  }

  const parsed = updateCourseSchema.safeParse({
    id: String(formData.get("id") ?? ""),
    slug: String(formData.get("slug") ?? ""),
    title: String(formData.get("title") ?? ""),
    description: String(formData.get("description") ?? ""),
    difficulty: String(formData.get("difficulty") ?? ""),
    orderIndex: Number(formData.get("orderIndex") ?? 0),
    isPublished: String(formData.get("isPublished") ?? "") === "true",
  });
  if (!parsed.success) {
    return {
      success: false,
      message: "Please correct the highlighted fields.",
      errors: parsed.error.flatten().fieldErrors,
    };
  }

  const { id, ...data } = parsed.data;
  const course = await db.course.findUnique({
    where: { id },
    select: { slug: true },
  });
  if (!course) return { success: false, message: "Course not found." };

  await db.course.update({ where: { id }, data });
  revalidatePath("/admin/courses");
  revalidatePath("/learn");
  revalidateLearnerSurfaces();
  invalidateCurriculumCaches();
  return { success: true, message: "Course updated." };
}
