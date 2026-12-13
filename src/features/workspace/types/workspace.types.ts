import type { AchievementAward } from "@/lib/gamification";
import type { RustExecutionResult } from "@/types/rust-execution";

export type WorkspaceSubmissionResult = RustExecutionResult & {
  passed: boolean;
  xpEarned: number;
  attemptsCount: number;
  awardedBadges: AchievementAward[];
};

export type WorkspaceState = {
  status: "idle" | "running" | "passed" | "failed" | "error";
  stdout: string;
  stderr: string;
  passed: boolean;
  attemptsCount: number;
  xpEarned: number;
};

export type HintsJson = string[];

export type QuizQuestionResult = {
  questionId: string;
  correct: boolean;
  selected: number[];
  correctAnswers: number[];
  explanation: string | null;
};

export type QuizAttemptSummary = {
  score: number;
  total: number;
  passed: boolean;
  createdAt: Date;
};

export type QuizSubmissionResult = {
  score: number;
  total: number;
  percentage: number;
  passed: boolean;
  xpEarned: number;
  results: QuizQuestionResult[];
  awardedBadges: AchievementAward[];
};
