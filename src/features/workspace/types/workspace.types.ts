import type { Prisma } from "@prisma/client";

import type { AchievementAward } from "@/lib/gamification";
import type { RustTestResult } from "@/lib/cargo-test";

export type { RustTestResult, RustTestStatus } from "@/lib/cargo-test";

export type RustRunnerEdition = "2015" | "2018" | "2021" | "2024";
export type RustRunnerChannel = "stable" | "beta" | "nightly";
export type RustRunnerMode = "debug" | "release";

export type RustRunnerOptions = {
  edition: RustRunnerEdition;
  channel: RustRunnerChannel;
  mode: RustRunnerMode;
  stdin: string;
  crates: string[];
};

export type RustExecutionResult = {
  stdout: string;
  stderr: string;
  success: boolean;
  executionTimeMs: number;
  exitDetail?: string;
  tests: RustTestResult[];
};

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

type UserLessonProgressArgs = {
  where: { userId: string };
  select: { status: true; completedAt: true; attemptsCount: true };
};

export type CourseWithProgress = Prisma.CourseGetPayload<{
  include: {
    modules: {
      include: {
        lessons: {
          include: { lessonProgress: UserLessonProgressArgs };
        };
      };
    };
  };
}>;

export type LessonWithProgress = Prisma.LessonGetPayload<{
  include: {
    lessonProgress: UserLessonProgressArgs;
  };
}>;
export type QuizQuestionView = {
  id: string;
  prompt: string;
  type: "SINGLE" | "MULTIPLE";
  options: string[];
  explanation: string | null;
};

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
