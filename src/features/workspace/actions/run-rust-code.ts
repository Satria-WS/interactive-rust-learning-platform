"use server";

import { redirect } from "next/navigation";
import { headers } from "next/headers";

import { auth } from "@/lib/auth";
import { db } from "@/lib/db";
import { executeRustCode } from "@/lib/rust-runner";
import { didAllTestsPass } from "@/lib/cargo-test";
import { readRunnerOptions } from "@/features/workspace/actions/runner-options";
import { runRustCodeSchema } from "@/features/workspace/schemas/workspace-schema";
import type { RustExecutionResult } from "@/features/workspace/types/workspace.types";
import type { ActionResponse } from "@/types/action-response";

export async function runRustCode(
  _state: ActionResponse<RustExecutionResult> | null,
  formData: FormData,
): Promise<ActionResponse<RustExecutionResult>> {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) redirect("/login");

  const input = {
    lessonSlug: String(formData.get("lessonSlug") ?? ""),
    code: String(formData.get("code") ?? ""),
    runner: readRunnerOptions(formData),
  };
  const parsed = runRustCodeSchema.safeParse(input);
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
    select: { id: true, testHarnessCode: true },
  });
  if (!lesson) {
    return { success: false, message: "Lesson not found." };
  }

  try {
    const hasHarness = lesson.testHarnessCode.trim().length > 0;
    const result = await executeRustCode(
      hasHarness
        ? `${parsed.data.code}\n${lesson.testHarnessCode}`
        : parsed.data.code,
      hasHarness,
      parsed.data.runner,
    );
    const passed = hasHarness
      ? result.success && didAllTestsPass(result.tests)
      : result.success;
    return {
      success: true,
      message: hasHarness
        ? passed
          ? "All tests passed."
          : "Tests ran, but one or more tests failed."
        : passed
          ? "Code compiled successfully."
          : "Compilation failed.",
      data: result,
    };
  } catch (error) {
    console.error("Rust code execution failed.", error);
    return {
      success: false,
      message: "Rust execution failed.",
      data: {
        stdout: "",
        stderr: error instanceof Error ? error.message : "Unknown runner error.",
        success: false,
        executionTimeMs: 0,
        tests: [],
      },
    };
  }
}