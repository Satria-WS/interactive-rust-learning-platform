"use server";

import { redirect } from "next/navigation";
import { headers } from "next/headers";

import { auth } from "@/lib/auth";
import { db } from "@/lib/db";
import { executeRustCode } from "@/lib/rust-runner";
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
    select: { id: true },
  });
  if (!lesson) {
    return { success: false, message: "Lesson not found." };
  }

  try {
    const result = await executeRustCode(
      parsed.data.code,
      false,
      parsed.data.runner,
    );
    return {
      success: true,
      message: result.success ? "Code compiled successfully." : "Compilation failed.",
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