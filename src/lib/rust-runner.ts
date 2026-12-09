import type { RustExecutionResult } from "@/features/workspace/types/workspace.types";

const RUST_RUNNER_URL = process.env.RUST_RUNNER_URL ?? "https://play.rust-lang.org/execute";

export async function executeRustCode(
  code: string,
  tests: boolean,
): Promise<RustExecutionResult> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 12000);

  const res = await fetch(RUST_RUNNER_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      code,
      tests,
      timeout: 12,
      output: "stdout",
    }),
    signal: controller.signal,
  });

  clearTimeout(timeout);

  if (!res.ok) {
    throw new Error(`Rust runner returned ${res.status}`);
  }

  const data = (await res.json()) as {
    stdout: string;
    stderr: string;
  };

  return {
    stdout: data.stdout ?? "",
    stderr: data.stderr ?? "",
  };
}