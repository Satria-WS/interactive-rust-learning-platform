import type { RustTestResult } from "@/lib/cargo-test";

export function normalizeProgramOutput(output: string): string {
  return output.replace(/\r\n?/g, "\n");
}

export function matchesExpectedOutput(
  actual: string,
  expected: string,
): boolean {
  return normalizeProgramOutput(actual) === normalizeProgramOutput(expected);
}

export function createExpectedOutputTestResult(
  actual: string,
  expected: string,
): RustTestResult {
  return {
    name: "expected_output",
    status: matchesExpectedOutput(actual, expected) ? "passed" : "failed",
  };
}
