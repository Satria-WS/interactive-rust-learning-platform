"use server";

import { revalidatePath } from "next/cache";

import { db } from "@/lib/db";
import { requireCurrentSession } from "@/lib/get-current-session";
import {
  recordLessonAttempt,
  recordLessonCompletion,
} from "@/lib/lesson-completion";
import { revalidateLearnerSurfaces } from "@/lib/revalidate";
import { describeAwards } from "@/lib/gamification";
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
  const session = await requireCurrentSession();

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

    if (!passed) {
      await recordLessonAttempt(transaction, {
        userId,
        lessonId: lesson.id,
        savedCode: lesson.starterCode,
      });
      return { xpEarned: 0, awardedBadges: [] };
    }

    const completion = await recordLessonCompletion(transaction, {
      userId,
      lesson,
      now,
      savedCode: lesson.starterCode,
      incrementAttempts: true,
    });
    return {
      xpEarned: completion.xpEarned,
      awardedBadges: completion.awardedBadges,
    };
  });

  revalidatePath("/learn");
  revalidatePath(`/workspace/${parsed.data.lessonSlug}`);
  revalidateLearnerSurfaces(parsed.data.lessonSlug, userId);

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
