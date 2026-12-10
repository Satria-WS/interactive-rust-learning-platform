import { z } from "zod";

const lessonSlug = z.string().min(1, "Lesson is required");

function parseCrateNames(value: string): string[] {
  return [
    ...new Set(
      value
        .split(/[\s,]+/)
        .map((name) => name.trim())
        .filter(Boolean),
    ),
  ];
}

function isValidCrateName(name: string): boolean {
  return /^[A-Za-z0-9][A-Za-z0-9_-]{0,63}$/.test(name);
}

const runnerCrates = z
  .string()
  .max(500, "Crate list is too long.")
  .default("")
  .refine((value) => parseCrateNames(value).every(isValidCrateName), {
    message: "Use comma-separated crate names (letters, numbers, - and _).",
  })
  .transform(parseCrateNames)
  .refine((crates) => crates.length <= 10, {
    message: "Add at most 10 crates.",
  });

export const rustRunnerOptionsSchema = z
  .object({
    edition: z.enum(["2015", "2018", "2021", "2024"]).default("2021"),
    channel: z.enum(["stable", "beta", "nightly"]).default("stable"),
    mode: z.enum(["debug", "release"]).default("debug"),
    stdin: z
      .string()
      .max(20_000, "Standard input is too long.")
      .default(""),
    crates: runnerCrates,
  })
  .default({
    edition: "2021",
    channel: "stable",
    mode: "debug",
    stdin: "",
    crates: [],
  });

export const workspaceHintsSchema = z.array(z.string());

export const runRustCodeSchema = z.object({
  lessonSlug,
  code: z.string().min(1, "Code is required"),
  runner: rustRunnerOptionsSchema,
});

export const submitLessonSolutionSchema = z.object({
  lessonSlug,
  code: z.string().min(1, "Code is required"),
  runner: rustRunnerOptionsSchema,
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
