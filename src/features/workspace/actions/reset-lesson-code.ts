"use server";

import { db } from "@/lib/db";
import { requireCurrentSession } from "@/lib/get-current-session";
import { resetLessonCodeSchema } from "@/features/workspace/schemas/workspace-schema";
import type { ActionResponse } from "@/types/action-response";

export async function resetLessonCode(
  _state: ActionResponse | null,
  formData: FormData,
): Promise<ActionResponse> {
  const session = await requireCurrentSession();

  const input = {
    lessonSlug: String(formData.get("lessonSlug") ?? ""),
  };
  const parsed = resetLessonCodeSchema.safeParse(input);
  if (!parsed.success) {
    return {
      success: false,
      message: "Please correct the highlighted fields.",
      errors: parsed.error.flatten().fieldErrors,
    };
  }

  const userId = session.user.id;
  const lesson = await db.lesson.findFirst({
    where: {
      slug: parsed.data.lessonSlug,
      module: { course: { isPublished: true } },
    },
    select: { id: true, starterCode: true },
  });
  if (!lesson) {
    return {
      success: false,
      message: "Lesson not found.",
    };
  }

  await db.userLessonProgress.upsert({
    where: { userId_lessonId: { userId, lessonId: lesson.id } },
    update: { savedCode: lesson.starterCode },
    create: {
      userId,
      lessonId: lesson.id,
      savedCode: lesson.starterCode,
    },
  });

  return {
    success: true,
    message: "Code reset to starter.",
  };
}