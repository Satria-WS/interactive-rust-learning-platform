import { BATCH_A } from "./batch-a";
import { BATCH_B1 } from "./batch-b1";
import { BATCH_B2 } from "./batch-b2";
import { BATCH_C1 } from "./batch-c1";
import { BATCH_C2A } from "./batch-c2a";
import { BATCH_C2B } from "./batch-c2b";
import { BATCH_C2C } from "./batch-c2c";
import { BATCH_D1 } from "./batch-d1";
import { BATCH_D2 } from "./batch-d2";
import { BATCH_D3 } from "./batch-d3";
import type { ChallengeSpec } from "./types";

/**
 * All 76 Rust Fundamentals challenge specs, ordered by challenge number.
 * Importing this module validates the invariants the seed and verification
 * tooling rely on, so a broken batch fails fast instead of seeding garbage.
 */
function assertWellFormed(specs: ChallengeSpec[]): void {
  if (specs.length !== 76) {
    throw new Error(`Expected exactly 76 challenge specs, found ${specs.length}.`);
  }
  const numbers = new Set<number>();
  const slugs = new Set<string>();
  for (const spec of specs) {
    if (numbers.has(spec.number)) {
      throw new Error(`Duplicate challenge number ${spec.number} (${spec.slug}).`);
    }
    if (slugs.has(spec.slug)) {
      throw new Error(`Duplicate challenge slug ${spec.slug}.`);
    }
    numbers.add(spec.number);
    slugs.add(spec.slug);
    if (spec.starterCode.trim() === "" || spec.solutionCode.trim() === "") {
      throw new Error(`Challenge ${spec.number} (${spec.slug}) has an empty starter or solution.`);
    }
    if (spec.expectedOutput === null && spec.testHarnessCode.trim() === "") {
      throw new Error(`Challenge ${spec.number} (${spec.slug}) has no test harness or expected output.`);
    }
    if (spec.expectedOutput !== null && spec.testHarnessCode.trim() !== "") {
      throw new Error(`Challenge ${spec.number} (${spec.slug}) must use output validation, not a test harness.`);
    }
    if (spec.solutionCode.includes("todo!()")) {
      throw new Error(`Challenge ${spec.number} (${spec.slug}) solution contains todo!().`);
    }
    if (/\bchallenge_\d{2}\b/.test(spec.solutionCode)) {
      throw new Error(`Challenge ${spec.number} (${spec.slug}) still exposes a generated challenge_XX API.`);
    }
  }
  for (let n = 1; n <= 76; n++) {
    if (!numbers.has(n)) {
      throw new Error(`Missing challenge number ${n}.`);
    }
  }
}

const combined = [...BATCH_A, ...BATCH_B1, ...BATCH_B2, ...BATCH_C1, ...BATCH_C2A, ...BATCH_C2B, ...BATCH_C2C, ...BATCH_D1, ...BATCH_D2, ...BATCH_D3];
assertWellFormed(combined);

export const ALL_CHALLENGE_SPECS: ChallengeSpec[] = combined.sort((a, b) => a.number - b.number);

export type { ChallengeSpec } from "./types";
export { XP_BY_DIFFICULTY, MINUTES_BY_DIFFICULTY } from "./types";
