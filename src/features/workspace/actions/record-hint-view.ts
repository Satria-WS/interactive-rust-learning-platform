"use server";

import { z } from "zod";

import { db } from "@/lib/db";
import { requireCurrentSession } from "@/lib/get-current-session";

const recordHintViewSchema = z.object({
  lessonSlug: z.string().trim().min(1),
});

export async function recordHintView(lessonSlug: string) {
  const session = await requireCurrentSession();

  const parsed = recordHintViewSchema.safeParse({ lessonSlug });
  if (!parsed.success) {
    return { success: false, message: "Lesson not found." };
  }

  const lesson = await db.lesson.findFirst({
    where: {
      slug: parsed.data.lessonSlug,
      module: { course: { isPublished: true } },
    },
    select: { id: true, starterCode: true },
  });
  if (!lesson) {
    return { success: false, message: "Lesson not found." };
  }

  await db.userLessonProgress.upsert({
    where: {
      userId_lessonId: { userId: session.user.id, lessonId: lesson.id },
    },
    create: {
      userId: session.user.id,
      lessonId: lesson.id,
      savedCode: lesson.starterCode,
      hintsCount: 1,
    },
    update: {
      hintsCount: { increment: 1 },
    },
  });

  return { success: true, message: "Hint tracked." };
}
