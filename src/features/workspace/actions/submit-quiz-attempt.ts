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
import {
  quizAnswersSchema,
  submitQuizAttemptSchema,
} from "@/features/workspace/schemas/workspace-schema";
import type {
  QuizQuestionResult,
  QuizSubmissionResult,
} from "@/features/workspace/types/workspace.types";
import type { ActionResponse } from "@/types/action-response";

function readStringArray(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  return value.filter((item): item is string => typeof item === "string");
}

function readNumberArray(value: unknown): number[] {
  if (!Array.isArray(value)) return [];
  return value.filter(
    (item): item is number => typeof item === "number" && Number.isInteger(item),
  );
}

function normalizeAnswers(values: number[], optionCount: number): number[] {
  return [...new Set(values)]
    .filter((value) => value >= 0 && value < optionCount)
    .sort((a, b) => a - b);
}

export async function submitQuizAttempt(
  _state: ActionResponse<QuizSubmissionResult> | null,
  formData: FormData,
): Promise<ActionResponse<QuizSubmissionResult>> {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) redirect("/login");

  const parsed = submitQuizAttemptSchema.safeParse({
    lessonSlug: String(formData.get("lessonSlug") ?? ""),
    answersJson: String(formData.get("answersJson") ?? ""),
  });
  if (!parsed.success) {
    return {
      success: false,
      message: "Please answer the quiz before submitting.",
      errors: parsed.error.flatten().fieldErrors,
    };
  }

  let answers: Record<string, number[]>;
  try {
    answers = quizAnswersSchema.parse(JSON.parse(parsed.data.answersJson));
  } catch {
    return { success: false, message: "Quiz answers are invalid." };
  }

  const lesson = await db.lesson.findFirst({
    where: {
      slug: parsed.data.lessonSlug,
      lessonType: "QUIZ",
      module: { course: { isPublished: true } },
    },
    select: {
      id: true,
      xpReward: true,
      quizPassingScore: true,
      starterCode: true,
      lessonType: true,
      quizQuestions: {
        orderBy: { orderIndex: "asc" },
        select: {
          id: true,
          type: true,
          optionsJson: true,
          correctJson: true,
          explanation: true,
        },
      },
    },
  });
  if (!lesson || lesson.quizQuestions.length === 0) {
    return { success: false, message: "Quiz questions not found." };
  }

  const results: QuizQuestionResult[] = [];
  for (const question of lesson.quizQuestions) {
    const options = readStringArray(question.optionsJson);
    const correctAnswers = normalizeAnswers(
      readNumberArray(question.correctJson),
      options.length,
    );
    const selected = normalizeAnswers(
      answers[question.id] ?? [],
      options.length,
    );
    const correct =
      correctAnswers.length > 0 &&
      correctAnswers.length === selected.length &&
      correctAnswers.every((value, index) => value === selected[index]);

    results.push({
      questionId: question.id,
      correct,
      selected,
      correctAnswers,
      explanation: question.explanation,
    });
  }

  const total = lesson.quizQuestions.length;
  const score = results.filter((result) => result.correct).length;
  const percentage = total > 0 ? Math.round((score / total) * 100) : 0;
  const passed = percentage >= lesson.quizPassingScore;
  const userId = session.user.id;
  const now = new Date();

  const progress = await db.$transaction(async (transaction) => {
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
    if (!user) throw new Error("User not found while recording quiz attempt.");

    const firstCompletion = passed && existing?.status !== "COMPLETED";
    const isCompleted = passed || existing?.status === "COMPLETED";

    await transaction.quizAttempt.create({
      data: {
        userId,
        lessonId: lesson.id,
        score,
        total,
        passed,
        answersJson: answers,
      },
    });

    await transaction.userLessonProgress.upsert({
      where: { userId_lessonId: { userId, lessonId: lesson.id } },
      update: {
        status: isCompleted ? "COMPLETED" : "IN_PROGRESS",
        attemptsCount: { increment: 1 },
        ...(firstCompletion ? { completedAt: now } : {}),
      },
      create: {
        userId,
        lessonId: lesson.id,
        status: passed ? "COMPLETED" : "IN_PROGRESS",
        savedCode: lesson.starterCode,
        attemptsCount: 1,
        completedAt: passed ? now : null,
      },
    });

    if (passed) {
      const nextStreak = getNextStreak(
        user.currentStreak,
        user.lastActiveAt,
        now,
      );

      await transaction.user.update({
        where: { id: userId },
        data: {
          ...(firstCompletion ? { totalXp: { increment: lesson.xpReward } } : {}),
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
        hasCompletedCourse: firstCompletion
          ? await hasCompletedCourse(transaction, userId)
          : false,
        lessonType: lesson.lessonType,
        lessonCompletedFirstTime: firstCompletion,
      });

      await recordDailyActivity(transaction, userId, {
        xpEarned: (firstCompletion ? lesson.xpReward : 0) + xpAwarded,
        streakCount: nextStreak,
        date: now,
      });

      return {
        xpEarned: (firstCompletion ? lesson.xpReward : 0) + xpAwarded,
        awardedBadges: awards,
      };
    }

    return { xpEarned: 0, awardedBadges: [] };
  });

  revalidatePath("/learn");
  revalidatePath(`/workspace/${parsed.data.lessonSlug}`);
  revalidateLearnerSurfaces(parsed.data.lessonSlug);

  const badgeMessage = describeAwards(progress.awardedBadges);

  return {
    success: true,
    message: passed
      ? progress.xpEarned > 0
        ? `Quiz passed! You earned ${progress.xpEarned} XP.${badgeMessage}`
        : `Quiz passed. This lesson has already awarded XP.${badgeMessage}`
      : `You scored ${percentage}%. Review the explanations and try again.`,
    data: {
      score,
      total,
      percentage,
      passed,
      xpEarned: progress.xpEarned,
      results,
      awardedBadges: progress.awardedBadges,
    },
  };
}
