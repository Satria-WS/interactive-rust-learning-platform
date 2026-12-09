"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { headers } from "next/headers";

import { auth } from "@/lib/auth";
import { db } from "@/lib/db";
import { executeRustCode } from "@/lib/rust-runner";
import { getNextStreak } from "@/lib/streak";
import { submitLessonSolutionSchema } from "@/features/workspace/schemas/workspace-schema";
import type {
  RustExecutionResult,
  WorkspaceSubmissionResult,
} from "@/features/workspace/types/workspace.types";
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
  try {
    result = await executeRustCode(
      `${parsed.data.code}\n${lesson.testHarnessCode}`,
      true,
    );
  } catch (error) {
    console.error("Rust lesson submission failed.", error);
    return {
      success: false,
      message: "Rust execution failed. Please try again.",
    };
  }

  const passed = result.success;
  const now = new Date();
  const userId = session.user.id;
  const progress = await db.$transaction(async (transaction) => {
    const [existingProgress, user] = await Promise.all([
      transaction.userLessonProgress.findUnique({
        where: { userId_lessonId: { userId, lessonId: lesson.id } },
        select: { status: true },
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
      await transaction.user.update({
        where: { id: userId },
        data: {
          currentStreak: getNextStreak(user.currentStreak, user.lastActiveAt, now),
          lastActiveAt: now,
          ...(firstCompletion ? { totalXp: { increment: lesson.xpReward } } : {}),
        },
      });
    }

    return {
      attemptsCount: updatedProgress.attemptsCount,
      xpEarned: firstCompletion ? lesson.xpReward : 0,
    };
  });

  revalidatePath("/learn");
  revalidatePath(`/workspace/${parsed.data.lessonSlug}`);

  return {
    success: true,
    message: passed
      ? progress.xpEarned > 0
        ? `Lesson passed! You earned ${progress.xpEarned} XP.`
        : "Lesson passed. This lesson has already awarded XP."
      : "Lesson failed. Review the compiler output and try again.",
    data: {
      ...result,
      passed,
      xpEarned: progress.xpEarned,
      attemptsCount: progress.attemptsCount,
    },
  };
}