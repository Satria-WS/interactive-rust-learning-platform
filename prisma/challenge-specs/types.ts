export type ChallengeDifficulty = "BEGINNER" | "INTERMEDIATE" | "ADVANCED";

/**
 * One explicit Rust Fundamentals challenge. Every field is authored by hand:
 * the prompt, starter, solution, and test harness must agree on item names,
 * signatures, and behavior. `verify-rust-fundamentals.ts` executes each
 * solution + harness pair through the Rust Playground.
 */
export type ChallengeSpec = {
  number: number;
  slug: string;
  title: string;
  moduleIndex: number;
  difficulty: ChallengeDifficulty;
  promptMarkdown: string;
  starterCode: string;
  solutionCode: string;
  testHarnessCode: string;
  expectedOutput: string | null;
  hintsJson: string[];
  xpReward: number;
  estimatedMinutes: number;
};

export const XP_BY_DIFFICULTY: Record<ChallengeDifficulty, number> = {
  BEGINNER: 10,
  INTERMEDIATE: 15,
  ADVANCED: 20,
};

export const MINUTES_BY_DIFFICULTY: Record<ChallengeDifficulty, number> = {
  BEGINNER: 6,
  INTERMEDIATE: 10,
  ADVANCED: 15,
};
