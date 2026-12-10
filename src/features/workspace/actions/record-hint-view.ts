"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { z } from "zod";

import { auth } from "@/lib/auth";
import { db } from "@/lib/db";

const recordHintViewSchema = z.object({
  lessonSlug: z.string().trim().min(1),
});

export async function recordHintView(lessonSlug: string) {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) redirect("/login");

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
