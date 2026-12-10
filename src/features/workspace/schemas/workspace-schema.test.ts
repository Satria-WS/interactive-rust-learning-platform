import { describe, expect, it } from "vitest";

import {
  completeArticleLessonSchema,
  quizAnswersSchema,
  resetLessonCodeSchema,
  runRustCodeSchema,
  saveDraftCodeSchema,
  submitLessonSolutionSchema,
  submitQuizAttemptSchema,
  workspaceHintsSchema,
} from "./workspace-schema";

describe("runRustCodeSchema", () => {
  it("accepts a lesson slug and non-empty code", () => {
    const result = runRustCodeSchema.safeParse({
      lessonSlug: "hello-rust",
      code: "fn main() {}",
    });

    expect(result.success).toBe(true);
  });

  it("applies default runner options when they are omitted", () => {
    const result = runRustCodeSchema.safeParse({
      lessonSlug: "hello-rust",
      code: "fn main() {}",
    });

    expect(result.success).toBe(true);
    if (!result.success) return;
    expect(result.data.runner).toEqual({
      edition: "2021",
      channel: "stable",
      mode: "debug",
      stdin: "",
      crates: [],
    });
  });

  it("accepts edition, channel, mode, stdin, and splits crates", () => {
    const result = runRustCodeSchema.safeParse({
      lessonSlug: "hello-rust",
      code: "fn main() {}",
      runner: {
        edition: "2024",
        channel: "nightly",
        mode: "release",
        stdin: "42\n",
        crates: "rand, serde serde_json",
      },
    });

    expect(result.success).toBe(true);
    if (!result.success) return;
    expect(result.data.runner).toEqual({
      edition: "2024",
      channel: "nightly",
      mode: "release",
      stdin: "42\n",
      crates: ["rand", "serde", "serde_json"],
    });
  });

  it("rejects unsupported edition, channel, and mode values", () => {
    for (const runner of [
      { edition: "2023", channel: "stable", mode: "debug" },
      { edition: "2021", channel: "edge", mode: "debug" },
      { edition: "2021", channel: "stable", mode: "fast" },
    ]) {
      expect(
        runRustCodeSchema.safeParse({
          lessonSlug: "hello-rust",
          code: "fn main() {}",
          runner,
        }).success,
      ).toBe(false);
    }
  });

  it("rejects invalid crate names", () => {
    const result = runRustCodeSchema.safeParse({
      lessonSlug: "hello-rust",
      code: "fn main() {}",
      runner: { crates: "rand, ../../etc/passwd" },
    });

    expect(result.success).toBe(false);
  });

  it("rejects more than ten crates", () => {
    const result = runRustCodeSchema.safeParse({
      lessonSlug: "hello-rust",
      code: "fn main() {}",
      runner: {
        crates: Array.from({ length: 11 }, (_, index) => `crate${index}`).join(
          ",",
        ),
      },
    });

    expect(result.success).toBe(false);
  });

  it("rejects empty code", () => {
    const result = runRustCodeSchema.safeParse({
      lessonSlug: "hello-rust",
      code: "",
    });

    expect(result.success).toBe(false);
  });

  it("rejects an empty lesson slug", () => {
    const result = runRustCodeSchema.safeParse({
      lessonSlug: "",
      code: "fn main() {}",
    });

    expect(result.success).toBe(false);
  });
});

describe("submitLessonSolutionSchema", () => {
  it("requires non-empty code", () => {
    const result = submitLessonSolutionSchema.safeParse({
      lessonSlug: "hello-rust",
      code: "",
    });

    expect(result.success).toBe(false);
  });
});

describe("saveDraftCodeSchema", () => {
  it("allows an empty draft so users can clear the editor", () => {
    const result = saveDraftCodeSchema.safeParse({
      lessonSlug: "hello-rust",
      code: "",
    });

    expect(result.success).toBe(true);
  });
});

describe("resetLessonCodeSchema", () => {
  it("only needs a lesson slug", () => {
    const result = resetLessonCodeSchema.safeParse({
      lessonSlug: "hello-rust",
    });

    expect(result.success).toBe(true);
  });

  it("rejects an empty lesson slug", () => {
    const result = resetLessonCodeSchema.safeParse({ lessonSlug: "" });

    expect(result.success).toBe(false);
  });
});

describe("workspaceHintsSchema", () => {
  it("accepts an array of strings", () => {
    const result = workspaceHintsSchema.safeParse(["hint one", "hint two"]);

    expect(result.success).toBe(true);
  });

  it("rejects non-string hints", () => {
    const result = workspaceHintsSchema.safeParse(["hint", 42]);

    expect(result.success).toBe(false);
  });
});


describe("completeArticleLessonSchema", () => {
  it("requires a lesson slug", () => {
    expect(
      completeArticleLessonSchema.safeParse({ lessonSlug: "hello-rust" })
        .success,
    ).toBe(true);
    expect(
      completeArticleLessonSchema.safeParse({ lessonSlug: "" }).success,
    ).toBe(false);
  });
});

describe("submitQuizAttemptSchema", () => {
  it("requires a lesson slug and answers JSON", () => {
    expect(
      submitQuizAttemptSchema.safeParse({
        lessonSlug: "quiz-1",
        answersJson: "{}",
      }).success,
    ).toBe(true);
    expect(
      submitQuizAttemptSchema.safeParse({
        lessonSlug: "quiz-1",
        answersJson: "",
      }).success,
    ).toBe(false);
  });
});

describe("quizAnswersSchema", () => {
  it("accepts a map of question ids to selected indexes", () => {
    const result = quizAnswersSchema.safeParse({
      "question-1": [0],
      "question-2": [0, 2],
    });

    expect(result.success).toBe(true);
  });

  it("rejects negative and non-integer indexes", () => {
    expect(quizAnswersSchema.safeParse({ q: [-1] }).success).toBe(false);
    expect(quizAnswersSchema.safeParse({ q: [1.5] }).success).toBe(false);
  });
});
