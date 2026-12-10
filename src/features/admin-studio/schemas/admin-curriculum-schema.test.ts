import { describe, expect, it } from "vitest";

import {
  adminCourseSchema,
  adminLessonSchema,
  deleteLessonSchema,
  updateCourseSchema,
  updateModuleSchema,
} from "./admin-curriculum-schema";

const validLesson = {
  moduleId: "module-1",
  slug: "hello-rust",
  title: "Hello, Rust!",
  lessonType: "CODING" as const,
  contentMarkdown: "# Hello",
  starterCode: "fn main() {}",
  solutionCode: "fn main() {}",
  testHarnessCode: "#[cfg(test)] mod tests {}",
  hintsJson: ["A hint"],
  xpReward: 10,
  orderIndex: 1,
};

describe("adminLessonSchema", () => {
  it("accepts a valid coding lesson", () => {
    const result = adminLessonSchema.safeParse(validLesson);

    expect(result.success).toBe(true);
  });

  it("accepts a valid quiz lesson", () => {
    const result = adminLessonSchema.safeParse({
      ...validLesson,
      lessonType: "QUIZ",
    });

    expect(result.success).toBe(true);
  });

  it("rejects an unknown lesson type", () => {
    const result = adminLessonSchema.safeParse({
      ...validLesson,
      lessonType: "VIDEO",
    });

    expect(result.success).toBe(false);
  });

  it("rejects an empty hints array", () => {
    const result = adminLessonSchema.safeParse({
      ...validLesson,
      hintsJson: [],
    });

    expect(result.success).toBe(false);
  });

  it("rejects a non-positive XP reward", () => {
    const result = adminLessonSchema.safeParse({
      ...validLesson,
      xpReward: 0,
    });

    expect(result.success).toBe(false);
  });
});

describe("adminCourseSchema", () => {
  it("accepts a valid course", () => {
    const result = adminCourseSchema.safeParse({
      slug: "rust-fundamentals",
      title: "Rust Fundamentals",
      description: "Learn Rust.",
      difficulty: "BEGINNER",
      orderIndex: 1,
      isPublished: true,
    });

    expect(result.success).toBe(true);
  });

  it("rejects an unknown difficulty", () => {
    const result = adminCourseSchema.safeParse({
      slug: "rust-fundamentals",
      title: "Rust Fundamentals",
      description: "Learn Rust.",
      difficulty: "EXPERT",
      orderIndex: 1,
      isPublished: true,
    });

    expect(result.success).toBe(false);
  });
});

describe("updateCourseSchema", () => {
  it("requires an id", () => {
    const result = updateCourseSchema.safeParse({
      slug: "rust-fundamentals",
      title: "Rust Fundamentals",
      description: "Learn Rust.",
      difficulty: "BEGINNER",
      orderIndex: 1,
      isPublished: true,
    });

    expect(result.success).toBe(false);
  });

  it("accepts a course with an id", () => {
    const result = updateCourseSchema.safeParse({
      id: "course-1",
      slug: "rust-fundamentals",
      title: "Rust Fundamentals",
      description: "Learn Rust.",
      difficulty: "BEGINNER",
      orderIndex: 1,
      isPublished: true,
    });

    expect(result.success).toBe(true);
  });
});

describe("updateModuleSchema", () => {
  it("accepts a module update without a courseId", () => {
    const result = updateModuleSchema.safeParse({
      id: "module-1",
      title: "The Rust Basics",
      description: "Start here.",
      orderIndex: 1,
    });

    expect(result.success).toBe(true);
  });

  it("requires an id", () => {
    const result = updateModuleSchema.safeParse({
      title: "The Rust Basics",
      description: "Start here.",
      orderIndex: 1,
    });

    expect(result.success).toBe(false);
  });
});

describe("deleteLessonSchema", () => {
  it("requires a lesson id", () => {
    expect(deleteLessonSchema.safeParse({ id: "lesson-1" }).success).toBe(true);
    expect(deleteLessonSchema.safeParse({ id: "" }).success).toBe(false);
  });
});
