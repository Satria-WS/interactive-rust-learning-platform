"use server";

import { revalidatePath } from "next/cache";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

import { auth } from "@/lib/auth";
import { db } from "@/lib/db";
import { revalidateLearnerSurfaces } from "@/lib/revalidate";
import { getNextStreak } from "@/lib/streak";
import {
  awardAchievements,
  describeAwards,
  hasCompletedCourse,
  recordDailyActivity,
} from "@/lib/gamification";
import { completeArticleLessonSchema } from "@/features/workspace/schemas/workspace-schema";
import type { ActionResponse } from "@/types/action-response";
import type { AchievementAward } from "@/lib/gamification";

export type CompleteArticleResult = {
  xpEarned: number;
  awardedBadges: AchievementAward[];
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
    select: { id: true, xpReward: true, starterCode: true, lessonType: true },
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
      const nextStreak = getNextStreak(
        user.currentStreak,
        user.lastActiveAt,
        now,
      );

      await transaction.user.update({
        where: { id: userId },
        data: {
          totalXp: { increment: lesson.xpReward },
          currentStreak: nextStreak,
          lastActiveAt: now,
        },
      });

      const completedLessons = await transaction.userLessonProgress.count({
        where: { userId, status: "COMPLETED" },
      });
      const { awards, xpAwarded } = await awardAchievements(transaction, userId, {
        completedLessons,
        currentStreak: nextStreak,
        hasCompletedCourse: await hasCompletedCourse(transaction, userId),
        lessonType: lesson.lessonType,
        lessonCompletedFirstTime: true,
      });

      const xpEarned = lesson.xpReward + xpAwarded;
      await recordDailyActivity(transaction, userId, {
        xpEarned,
        streakCount: nextStreak,
        date: now,
      });

      return { xpEarned, awardedBadges: awards };
    }

    return { xpEarned: 0, awardedBadges: [] };
  });

  revalidatePath("/learn");
  revalidatePath(`/workspace/${parsed.data.lessonSlug}`);
  revalidateLearnerSurfaces(parsed.data.lessonSlug);

  return {
    success: true,
    message:
      result.xpEarned > 0
        ? `Article completed! You earned ${result.xpEarned} XP.${describeAwards(result.awardedBadges)}`
        : "Article already completed.",
    data: result,
  };
}
