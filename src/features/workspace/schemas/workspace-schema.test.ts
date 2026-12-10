import { describe, expect, it } from "vitest";

import {
  resetLessonCodeSchema,
  runRustCodeSchema,
  saveDraftCodeSchema,
  submitLessonSolutionSchema,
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
