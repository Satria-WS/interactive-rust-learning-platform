import type { Prisma } from "@prisma/client";

export type RustExecutionResult = {
  stdout: string;
  stderr: string;
  success: boolean;
  executionTimeMs: number;
};

export type WorkspaceSubmissionResult = RustExecutionResult & {
  passed: boolean;
  xpEarned: number;
  attemptsCount: number;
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