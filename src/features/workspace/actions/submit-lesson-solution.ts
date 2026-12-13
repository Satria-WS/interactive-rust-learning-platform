"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { headers } from "next/headers";
import type { Prisma } from "@prisma/client";

import { auth } from "@/lib/auth";
import { db } from "@/lib/db";
import { revalidateLearnerSurfaces } from "@/lib/revalidate";
import { executeRustCode } from "@/lib/rust-runner";
import { didAllTestsPass } from "@/lib/cargo-test";
import {
  createExpectedOutputTestResult,
  matchesExpectedOutput,
} from "@/lib/program-output";
import {
  awardAchievements,
  describeAwards,
  hasCompletedCourse,
  recordDailyActivity,
} from "@/lib/gamification";
import { getNextStreak } from "@/lib/streak";
import { readRunnerOptions } from "@/features/workspace/actions/runner-options";
import { submitLessonSolutionSchema } from "@/features/workspace/schemas/workspace-schema";
import type { RustExecutionResult } from "@/types/rust-execution";
import type { WorkspaceSubmissionResult } from "@/features/workspace/types/workspace.types";
import type { ActionResponse } from "@/types/action-response";

export async function submitLessonSolution(
  _state: ActionResponse<WorkspaceSubmissionResult> | null,
  formData: FormData,
): Promise<ActionResponse<WorkspaceSubmissionResult>> {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) redirect("/login");

  const input = {
    lessonSlug: String(formData.get("lessonSlug") ?? ""),
    code: String(formData.get("code") ?? ""),
    runner: readRunnerOptions(formData),
  };
  const parsed = submitLessonSolutionSchema.safeParse(input);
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
      module: { course: { isPublished: true } },
    },
  });

  if (!lesson) {
    return {
      success: false,
      message: "Lesson not found.",
    };
  }

  let result: RustExecutionResult;
  const checksOutput = lesson.expectedOutput !== null;
  try {
    result = await executeRustCode(
      checksOutput
        ? parsed.data.code
        : `${parsed.data.code}\n${lesson.testHarnessCode}`,
      !checksOutput,
      parsed.data.runner,
    );
  } catch (error) {
    console.error("Rust lesson submission failed.", error);
    return {
      success: false,
      message: "Rust execution failed. Please try again.",
    };
  }

  const passed =
    result.success &&
    (checksOutput
      ? matchesExpectedOutput(result.stdout, lesson.expectedOutput ?? "")
      : didAllTestsPass(result.tests));
  if (checksOutput) {
    result = {
      ...result,
      tests: [
        createExpectedOutputTestResult(
          result.stdout,
          lesson.expectedOutput ?? "",
          result.success,
        ),
      ],
    };
  }
  const now = new Date();
  const userId = session.user.id;
  const progress = await db.$transaction(async (transaction) => {
    const [existingProgress, user] = await Promise.all([
      transaction.userLessonProgress.findUnique({
        where: { userId_lessonId: { userId, lessonId: lesson.id } },
        select: { status: true, hintsCount: true },
      }),
      transaction.user.findUnique({
        where: { id: userId },
        select: { currentStreak: true, lastActiveAt: true },
      }),
    ]);
    if (!user) throw new Error("User not found while recording submission.");

    const firstCompletion = passed && existingProgress?.status !== "COMPLETED";
    const isCompleted = passed || existingProgress?.status === "COMPLETED";

    await transaction.submissionLog.create({
      data: {
        userId,
        lessonId: lesson.id,
        submittedCode: parsed.data.code,
        stdout: result.stdout,
        stderr: result.stderr,
        isPassed: passed,
        executionTimeMs: result.executionTimeMs,
        testResultsJson: result.tests as Prisma.InputJsonValue,
      },
    });

    const updatedProgress = await transaction.userLessonProgress.upsert({
      where: { userId_lessonId: { userId, lessonId: lesson.id } },
      update: {
        status: isCompleted ? "COMPLETED" : "IN_PROGRESS",
        savedCode: parsed.data.code,
        attemptsCount: { increment: 1 },
        ...(firstCompletion ? { completedAt: now } : {}),
      },
      create: {
        userId,
        lessonId: lesson.id,
        status: passed ? "COMPLETED" : "IN_PROGRESS",
        attemptsCount: 1,
        savedCode: parsed.data.code,
        completedAt: passed ? now : null,
      },
      select: { attemptsCount: true },
    });

    if (passed) {
      const nextStreak = getNextStreak(user.currentStreak, user.lastActiveAt, now);

      await transaction.user.update({
        where: { id: userId },
        data: {
          currentStreak: nextStreak,
          lastActiveAt: now,
          ...(firstCompletion ? { totalXp: { increment: lesson.xpReward } } : {}),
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
        lessonHintsCount: existingProgress?.hintsCount ?? 0,
      });

      await recordDailyActivity(transaction, userId, {
        xpEarned: (firstCompletion ? lesson.xpReward : 0) + xpAwarded,
        streakCount: nextStreak,
        date: now,
      });

      return {
        attemptsCount: updatedProgress.attemptsCount,
        xpEarned: (firstCompletion ? lesson.xpReward : 0) + xpAwarded,
        awardedBadges: awards,
      };
    }

    return {
      attemptsCount: updatedProgress.attemptsCount,
      xpEarned: 0,
      awardedBadges: [],
    };
  });

  revalidatePath("/learn");
  revalidatePath(`/workspace/${parsed.data.lessonSlug}`);
  revalidateLearnerSurfaces(parsed.data.lessonSlug);

  const badgeMessage = describeAwards(progress.awardedBadges);

  return {
    success: true,
    message: passed
      ? progress.xpEarned > 0
        ? `Lesson passed! You earned ${progress.xpEarned} XP.${badgeMessage}`
        : `Lesson passed. This lesson has already awarded XP.${badgeMessage}`
      : result.success && checksOutput
        ? "The program ran, but its output did not match. Compare it with the expected output and try again."
        : "Lesson failed. Review the compiler output and try again.",
    data: {
      ...result,
      passed,
      xpEarned: progress.xpEarned,
      attemptsCount: progress.attemptsCount,
      awardedBadges: progress.awardedBadges,
    },
  };
}