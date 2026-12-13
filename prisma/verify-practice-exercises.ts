import { executeRustCode, DEFAULT_RUNNER_OPTIONS } from "@/lib/rust-runner";
import { matchesExpectedOutput } from "@/lib/program-output";
import { PRACTICE_EXERCISES } from "./practice-exercises";

async function main() {
  let passed = 0;

  for (const [index, exercise] of PRACTICE_EXERCISES.entries()) {
    const result = await executeRustCode(
      exercise.solutionCode,
      false,
      DEFAULT_RUNNER_OPTIONS,
    );

    if (
      !result.success ||
      !matchesExpectedOutput(result.stdout, exercise.expectedOutput)
    ) {
      throw new Error(
        `Exercise ${index + 1} (${exercise.slug}) failed: ${
          !result.success
            ? result.stderr || result.exitDetail || "program did not execute successfully"
            : `expected ${JSON.stringify(exercise.expectedOutput)}, received ${JSON.stringify(result.stdout)}`
        }`,
      );
    }

    passed += 1;
    console.log(
      `[ok] Exercise ${index + 1} (${exercise.slug}) — expected output matched`,
    );
  }

  console.log(`All ${passed} Rust practice exercises passed verification.`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
