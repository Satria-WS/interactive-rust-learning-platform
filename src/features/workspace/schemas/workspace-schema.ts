import { z } from "zod";

const lessonSlug = z.string().min(1, "Lesson is required");

export const workspaceHintsSchema = z.array(z.string());

export const runRustCodeSchema = z.object({
  lessonSlug,
  code: z.string().min(1, "Code is required"),
});

export const submitLessonSolutionSchema = z.object({
  lessonSlug,
  code: z.string().min(1, "Code is required"),
});

export const saveDraftCodeSchema = z.object({
  lessonSlug,
  code: z.string(),
});

export const resetLessonCodeSchema = z.object({
  lessonSlug,
});
export const completeArticleLessonSchema = z.object({
  lessonSlug,
});

export const quizAnswersSchema = z.record(
  z.string(),
  z.array(z.number().int().min(0)),
);

export const submitQuizAttemptSchema = z.object({
  lessonSlug,
  answersJson: z.string().min(1, "Answers are required"),
});
