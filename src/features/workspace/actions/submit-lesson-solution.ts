"use server";

import { revalidatePath } from "next/cache";
import type { Prisma } from "@prisma/client";

import { db } from "@/lib/db";
import { requireCurrentSession } from "@/lib/get-current-session";
import {
  recordLessonAttempt,
  recordLessonCompletion,
} from "@/lib/lesson-completion";
import { revalidateLearnerSurfaces } from "@/lib/revalidate";
import { executeRustCode } from "@/lib/rust-runner";
import { didAllTestsPass } from "@/lib/cargo-test";
import {
  createExpectedOutputTestResult,
  matchesExpectedOutput,
} from "@/lib/program-output";
import { describeAwards } from "@/lib/gamification";
import { readRunnerOptions } from "@/features/workspace/actions/runner-options";
import { submitLessonSolutionSchema } from "@/features/workspace/schemas/workspace-schema";
import type { RustExecutionResult } from "@/types/rust-execution";
import type { WorkspaceSubmissionResult } from "@/features/workspace/types/workspace.types";
import type { ActionResponse } from "@/types/action-response";

export async function submitLessonSolution(
  _state: ActionResponse<WorkspaceSubmissionResult> | null,
  formData: FormData,
): Promise<ActionResponse<WorkspaceSubmissionResult>> {
  const session = await requireCurrentSession();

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

    if (!passed) {
      const attemptsCount = await recordLessonAttempt(transaction, {
        userId,
        lessonId: lesson.id,
        savedCode: parsed.data.code,
      });
      return { attemptsCount, xpEarned: 0, awardedBadges: [] };
    }

    const completion = await recordLessonCompletion(transaction, {
      userId,
      lesson,
      now,
      savedCode: parsed.data.code,
      incrementAttempts: true,
    });
    return {
      attemptsCount: completion.attemptsCount,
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