export type RustTestStatus = "passed" | "failed" | "ignored";

export type RustTestResult = {
  name: string;
  status: RustTestStatus;
};

const ANSI_ESCAPE_PATTERN = /\u001b\[[0-9;]*m/g;
const TEST_LINE_PATTERN = /^\s*test\s+(.+?)\s+\.\.\.\s+(ok|FAILED|ignored)\s*$/;

function toStatus(raw: string): RustTestStatus {
  if (raw === "ok") return "passed";
  if (raw === "ignored") return "ignored";
  return "failed";
}

/**
 * Extracts per-test results from `cargo test` output. The Playground streams
 * compiler output to stderr and test output to stdout, so only stdout is parsed.
 */
export function parseCargoTestOutput(stdout: string): RustTestResult[] {
  const results: RustTestResult[] = [];
  const seen = new Set<string>();

  for (const line of stdout.replace(ANSI_ESCAPE_PATTERN, "").split(/\r?\n/)) {
    const match = TEST_LINE_PATTERN.exec(line);
    if (!match) continue;

    const name = match[1].trim();
    if (!name || seen.has(name)) continue;

    seen.add(name);
    results.push({ name, status: toStatus(match[2]) });
  }

  return results;
}

export function countTestResults(tests: RustTestResult[]) {
  return tests.reduce(
    (counts, test) => {
      counts[test.status] += 1;
      return counts;
    },
    { passed: 0, failed: 0, ignored: 0 },
  );
}

export function didAllTestsPass(tests: RustTestResult[]): boolean {
  return (
    tests.length > 0 &&
    tests.every((test) => test.status === "passed")
  );
}
