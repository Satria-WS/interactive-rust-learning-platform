import type { LessonType, Prisma } from "@prisma/client";

import {
  awardAchievements,
  hasCompletedCourse,
  recordDailyActivity,
  type AchievementAward,
} from "@/lib/gamification";
import { getNextStreak } from "@/lib/streak";

export type LessonCompletionResult = {
  firstCompletion: boolean;
  attemptsCount: number;
  xpEarned: number;
  awardedBadges: AchievementAward[];
};

type LessonCompletionInput = {
  userId: string;
  lesson: {
    id: string;
    xpReward: number;
    lessonType: LessonType;
  };
  now: Date;
  savedCode: string;
  incrementAttempts: boolean;
};

type LessonAttemptInput = {
  userId: string;
  lessonId: string;
  savedCode: string;
};

/**
 * Records a failed attempt without ever downgrading a completed lesson.
 * Returns the updated attempt count.
 */
export async function recordLessonAttempt(
  tx: Prisma.TransactionClient,
  input: LessonAttemptInput,
): Promise<number> {
  const progress = await tx.userLessonProgress.upsert({
    where: {
      userId_lessonId: { userId: input.userId, lessonId: input.lessonId },
    },
    update: {
      savedCode: input.savedCode,
      attemptsCount: { increment: 1 },
    },
    create: {
      userId: input.userId,
      lessonId: input.lessonId,
      savedCode: input.savedCode,
      status: "IN_PROGRESS",
      attemptsCount: 1,
    },
    select: { attemptsCount: true },
  });

  await tx.userLessonProgress.updateMany({
    where: {
      userId: input.userId,
      lessonId: input.lessonId,
      status: "NOT_STARTED",
    },
    data: { status: "IN_PROGRESS" },
  });

  return progress.attemptsCount;
}

/**
 * Marks a lesson complete exactly once and records the shared side effects:
 * streak, lesson XP, achievements, and daily activity.
 *
 * The completion transition is a guarded update (`status != COMPLETED`), so
 * concurrent successful submissions cannot both claim `firstCompletion` and
 * award the lesson XP twice. Callers must run this inside a transaction.
 */
export async function recordLessonCompletion(
  tx: Prisma.TransactionClient,
  input: LessonCompletionInput,
): Promise<LessonCompletionResult> {
  const { userId, lesson, now } = input;

  const progress = await tx.userLessonProgress.upsert({
    where: {
      userId_lessonId: { userId, lessonId: lesson.id },
    },
    update: {
      savedCode: input.savedCode,
      ...(input.incrementAttempts
        ? { attemptsCount: { increment: 1 } }
        : {}),
    },
    create: {
      userId,
      lessonId: lesson.id,
      savedCode: input.savedCode,
      ...(input.incrementAttempts ? { attemptsCount: 1 } : {}),
    },
    select: { hintsCount: true, attemptsCount: true },
  });

  const transition = await tx.userLessonProgress.updateMany({
    where: {
      userId,
      lessonId: lesson.id,
      status: { not: "COMPLETED" },
    },
    data: {
      status: "COMPLETED",
      completedAt: now,
    },
  });

  const user = await tx.user.findUnique({
    where: { id: userId },
    select: { currentStreak: true, longestStreak: true, lastActiveAt: true },
  });
  if (!user) throw new Error("User not found while completing lesson.");

  const firstCompletion = transition.count === 1;
  const nextStreak = getNextStreak(user.currentStreak, user.lastActiveAt, now);

  // This user-row update also serializes concurrent completions for the same
  // learner before achievements are read, which keeps badge awards idempotent.
  await tx.user.update({
    where: { id: userId },
    data: {
      currentStreak: nextStreak,
      lastActiveAt: now,
      ...(nextStreak > user.longestStreak ? { longestStreak: nextStreak } : {}),
      ...(firstCompletion ? { totalXp: { increment: lesson.xpReward } } : {}),
    },
  });

  const completedLessons = await tx.userLessonProgress.count({
    where: { userId, status: "COMPLETED" },
  });
  const { awards, xpAwarded } = await awardAchievements(tx, userId, {
    completedLessons,
    currentStreak: nextStreak,
    hasCompletedCourse: firstCompletion
      ? await hasCompletedCourse(tx, userId)
      : false,
    lessonType: lesson.lessonType,
    lessonCompletedFirstTime: firstCompletion,
    lessonHintsCount: progress.hintsCount,
  });

  const lessonXp = firstCompletion ? lesson.xpReward : 0;
  const xpEarned = lessonXp + xpAwarded;
  await recordDailyActivity(tx, userId, {
    xpEarned,
    streakCount: nextStreak,
    date: now,
  });

  return {
    firstCompletion,
    attemptsCount: progress.attemptsCount,
    xpEarned,
    awardedBadges: awards,
  };
}
