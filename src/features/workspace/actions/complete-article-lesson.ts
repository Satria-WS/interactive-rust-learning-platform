"use server";

import { revalidatePath } from "next/cache";

import { db } from "@/lib/db";
import { requireCurrentSession } from "@/lib/get-current-session";
import { recordLessonCompletion } from "@/lib/lesson-completion";
import { revalidateLearnerSurfaces } from "@/lib/revalidate";
import { describeAwards } from "@/lib/gamification";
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
  const session = await requireCurrentSession();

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
  const result = await db.$transaction(async (transaction) =>
    recordLessonCompletion(transaction, {
      userId,
      lesson,
      now,
      savedCode: lesson.starterCode,
      incrementAttempts: false,
    }),
  );
  const completion = {
    xpEarned: result.xpEarned,
    awardedBadges: result.awardedBadges,
  };

  revalidatePath("/learn");
  revalidatePath(`/workspace/${parsed.data.lessonSlug}`);
  revalidateLearnerSurfaces(parsed.data.lessonSlug, userId);

  return {
    success: true,
    message:
      completion.xpEarned > 0
        ? `Article completed! You earned ${completion.xpEarned} XP.${describeAwards(completion.awardedBadges)}`
        : "Article already completed.",
    data: completion,
  };
}
