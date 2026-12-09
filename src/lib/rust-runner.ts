import type { RustExecutionResult } from "@/features/workspace/types/workspace.types";

const RUST_RUNNER_URL = process.env.RUST_RUNNER_URL ?? "https://play.rust-lang.org/execute";

export async function executeRustCode(
  code: string,
  tests: boolean,
): Promise<RustExecutionResult> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 12000);
  const startedAt = Date.now();

  try {
    const res = await fetch(RUST_RUNNER_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        channel: "stable",
        mode: "debug",
        edition: "2021",
        crateType: "bin",
        code,
        tests,
        backtrace: false,
      }),
      signal: controller.signal,
    });

    if (!res.ok) {
      throw new Error(`Rust runner returned ${res.status}`);
    }

    const data: unknown = await res.json();
    if (!data || typeof data !== "object" || Array.isArray(data)) {
      throw new Error("Rust runner returned an invalid response.");
    }

    const response = data as Record<string, unknown>;
    const stdout = response.stdout ?? "";
    const stderr = response.stderr ?? "";
    if (typeof stdout !== "string" || typeof stderr !== "string") {
      throw new Error("Rust runner returned invalid compiler output.");
    }

    if (
      response.success !== undefined &&
      typeof response.success !== "boolean"
    ) {
      throw new Error("Rust runner returned an invalid success status.");
    }
    if (
      response.exitCode !== undefined &&
      typeof response.exitCode !== "number"
    ) {
      throw new Error("Rust runner returned an invalid exit code.");
    }
    if (
      typeof response.success !== "boolean" &&
      typeof response.exitCode !== "number"
    ) {
      throw new Error("Rust runner did not return an execution status.");
    }

    const success =
      typeof response.success === "boolean"
        ? response.success
        : response.exitCode === 0;

    return {
      stdout,
      stderr,
      success,
      executionTimeMs: Date.now() - startedAt,
    };
  } finally {
    clearTimeout(timeout);
  }
}