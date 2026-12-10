"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";

import { auth } from "@/lib/auth";
import { db } from "@/lib/db";
import { didAllTestsPass } from "@/lib/cargo-test";
import { DEFAULT_RUNNER_OPTIONS, executeRustCode } from "@/lib/rust-runner";
import type { RustExecutionResult } from "@/features/workspace/types/workspace.types";
import type { ActionResponse } from "@/types/action-response";

/**
 * Admin-only harness preview. The harness is concatenated with the lesson's
 * private solution on the server so the code never travels through a client
 * component and the preview exercises the same code path as a real submission.
 */
export async function runAdminTestHarness(
  lessonId: string,
): Promise<ActionResponse<RustExecutionResult>> {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) redirect("/login");
  if (session.user.role !== "ADMIN") {
    return { success: false, message: "Only admins can preview test harnesses." };
  }

  const lesson = await db.lesson.findUnique({
    where: { id: lessonId },
    select: {
      id: true,
      title: true,
      solutionCode: true,
      testHarnessCode: true,
    },
  });

  if (!lesson) {
    return { success: false, message: "Lesson not found." };
  }

  if (!lesson.testHarnessCode.trim()) {
    return {
      success: false,
      message: "This lesson has no test harness to preview.",
    };
  }

  try {
    const result = await executeRustCode(
      `${lesson.solutionCode}\n${lesson.testHarnessCode}`,
      true,
      DEFAULT_RUNNER_OPTIONS,
    );
    const passed = result.success && didAllTestsPass(result.tests);
    return {
      success: true,
      message: passed
        ? "Harness passed against the saved solution."
        : "Harness ran, but the saved solution did not pass every test.",
      data: result,
    };
  } catch (error) {
    console.error("Could not run admin test harness.", error);
    return {
      success: false,
      message: "The Rust runner could not be reached. Try again.",
    };
  }
}
