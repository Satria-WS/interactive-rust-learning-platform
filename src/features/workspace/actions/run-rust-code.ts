"use server";

import { redirect } from "next/navigation";
import { headers } from "next/headers";

import { auth } from "@/lib/auth";
import { executeRustCode } from "@/lib/rust-runner";
import { runRustCodeSchema } from "@/features/workspace/schemas/workspace-schema";
import type { ActionResponse } from "@/types/action-response";

export async function runRustCode(
  _state: ActionResponse<{ stdout: string; stderr: string }> | null,
  formData: FormData,
): Promise<ActionResponse<{ stdout: string; stderr: string }>> {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) redirect("/login");

  const input = {
    code: String(formData.get("code") ?? ""),
  };
  const parsed = runRustCodeSchema.safeParse(input);
  if (!parsed.success) {
    return {
      success: false,
      message: "Please correct the highlighted fields.",
      errors: parsed.error.flatten().fieldErrors,
    };
  }

  try {
    const result = await executeRustCode(parsed.data.code, false);
    return {
      success: true,
      message: "Code compiled successfully.",
      data: { stdout: result.stdout, stderr: result.stderr },
    };
  } catch (error) {
    return {
      success: false,
      message: "Failed to run code. Please try again.",
      data: { stdout: "", stderr: String(error) },
    };
  }
}