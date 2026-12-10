"use server";

import { revalidatePath } from "next/cache";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

import { auth } from "@/lib/auth";
import { db } from "@/lib/db";
import { getNextStreak } from "@/lib/streak";
import { completeArticleLessonSchema } from "@/features/workspace/schemas/workspace-schema";
import type { ActionResponse } from "@/types/action-response";

export type CompleteArticleResult = {
  xpEarned: number;
};

export async function completeArticleLesson(
  _state: ActionResponse<CompleteArticleResult> | null,
  formData: FormData,
): Promise<ActionResponse<CompleteArticleResult>> {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) redirect("/login");

  const parsed = completeArticleLessonSchema.safeParse({
    lessonSlug: String(formData.get("lessonSlug") ?? ""),
  });
  if (!parsed.success) {
    return {
      success: false,
      message: "Please correct the highlighted fields.",
      errors: parsed.error.flatten().fieldErrors,
    };
  }

  const lesson = await db.lesson.findFirst({
    where: {
      slug: parsed.data.lessonSlug,
      lessonType: "ARTICLE",
      module: { course: { isPublished: true } },
    },
    select: { id: true, xpReward: true, starterCode: true },
  });
  if (!lesson) {
    return { success: false, message: "Lesson not found." };
  }

  const userId = session.user.id;
  const now = new Date();
  const result = await db.$transaction(async (transaction) => {
    const [existing, user] = await Promise.all([
      transaction.userLessonProgress.findUnique({
        where: { userId_lessonId: { userId, lessonId: lesson.id } },
        select: { status: true },
      }),
      transaction.user.findUnique({
        where: { id: userId },
        select: { currentStreak: true, lastActiveAt: true },
      }),
    ]);
    if (!user) throw new Error("User not found while completing article.");

    const firstCompletion = existing?.status !== "COMPLETED";

    await transaction.userLessonProgress.upsert({
      where: { userId_lessonId: { userId, lessonId: lesson.id } },
      update: {
        status: "COMPLETED",
        ...(firstCompletion ? { completedAt: now } : {}),
      },
      create: {
        userId,
        lessonId: lesson.id,
        status: "COMPLETED",
        savedCode: lesson.starterCode,
        completedAt: now,
      },
    });

    if (firstCompletion) {
      await transaction.user.update({
        where: { id: userId },
        data: {
          totalXp: { increment: lesson.xpReward },
          currentStreak: getNextStreak(
            user.currentStreak,
            user.lastActiveAt,
            now,
          ),
          lastActiveAt: now,
        },
      });
    }

    return { xpEarned: firstCompletion ? lesson.xpReward : 0 };
  });

  revalidatePath("/learn");
  revalidatePath(`/workspace/${parsed.data.lessonSlug}`);

  return {
    success: true,
    message:
      result.xpEarned > 0
        ? `Article completed! You earned ${result.xpEarned} XP.`
        : "Article already completed.",
    data: result,
  };
}
