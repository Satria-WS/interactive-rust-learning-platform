"use server";

import { redirect } from "next/navigation";
import { headers } from "next/headers";

import { auth } from "@/lib/auth";
import { db } from "@/lib/db";
import { executeRustCode } from "@/lib/rust-runner";
import { submitLessonSolutionSchema } from "@/features/workspace/schemas/workspace-schema";
import type { ActionResponse } from "@/types/action-response";

export async function submitLessonSolution(
  _state: ActionResponse | null,
  formData: FormData,
): Promise<ActionResponse> {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) redirect("/login");

  const input = {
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

  try {
    const userId = session.user.id;
    const lesson = await db.lesson.findUnique({
      where: { slug: "hello-rust" },
    });

    if (!lesson) {
      return {
        success: false,
        message: "Lesson not found.",
      };
    }

    const fullCode = `${parsed.data.code}\n${lesson.testHarnessCode}`;
    const result = await executeRustCode(fullCode, true);

    const passed = result.stderr.trim() === "";

    // Save submission log
    await db.submissionLog.create({
      data: {
        userId,
        lessonId: lesson.id,
        submittedCode: fullCode,
        stdout: result.stdout,
        stderr: result.stderr,
        isPassed: passed,
        executionTimeMs: 0,
      },
    });

    // Update progress
    await db.userLessonProgress.upsert({
      where: { userId_lessonId: { userId, lessonId: lesson.id } },
      update: {
        status: passed ? "COMPLETED" : "IN_PROGRESS",
        attemptsCount: { increment: 1 },
      },
      create: {
        userId,
        lessonId: lesson.id,
        status: passed ? "COMPLETED" : "IN_PROGRESS",
        attemptsCount: 1,
        savedCode: parsed.data.code,
      },
    });

    if (passed) {
      await db.user.updateMany({
        where: { id: userId },
        data: { totalXp: { increment: lesson.xpReward } },
      });
    }

    return {
      success: true,
      message: passed ? "Lesson passed! XP earned." : "Lesson failed. Please try again.",
    };
  } catch {
    return {
      success: false,
      message: "Failed to submit. Please try again.",
    };
  }
}