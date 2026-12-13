import type { ChallengeSpec } from "./types";
import { XP_BY_DIFFICULTY, MINUTES_BY_DIFFICULTY } from "./types";

/** Builds a fully-specified challenge from its authored parts. */
export function makeSpec(
  number: number,
  slug: string,
  title: string,
  moduleIndex: number,
  difficulty: ChallengeSpec["difficulty"],
  promptMarkdown: string,
  starterCode: string,
  solutionCode: string,
  testHarnessCode: string,
  hintsJson: string[],
  expectedOutput: string | null = null,
): ChallengeSpec {
  return {
    number,
    slug,
    title,
    moduleIndex,
    difficulty,
    promptMarkdown,
    starterCode,
    solutionCode,
    testHarnessCode,
    expectedOutput,
    hintsJson,
    xpReward: XP_BY_DIFFICULTY[difficulty],
    estimatedMinutes: MINUTES_BY_DIFFICULTY[difficulty],
  };
}
