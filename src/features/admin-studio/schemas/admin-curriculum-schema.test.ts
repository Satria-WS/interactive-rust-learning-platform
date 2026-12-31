import { describe, expect, it } from "vitest";

import {
  adminCourseSchema,
  adminLessonSchema,
  adminQuizQuestionsSchema,
  createLearningPathSchema,
  deleteLessonSchema,
  updateCourseSchema,
  updateLearningPathSchema,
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
  expectedOutput: null,
  hintsJson: ["A hint"],
  xpReward: 10,
  estimatedMinutes: 5,
  quizPassingScore: 70,
  orderIndex: 1,
};

describe("adminLessonSchema", () => {
  it("accepts a valid coding lesson", () => {
    const result = adminLessonSchema.safeParse(validLesson);

    expect(result.success).toBe(true);
  });

  it("accepts a complete main program with expected output instead of a test harness", () => {
    const result = adminLessonSchema.safeParse({
      ...validLesson,
      starterCode: "fn main() {}",
      solutionCode: 'fn main() { println!("Hello, world!"); }',
      testHarnessCode: "",
      expectedOutput: "Hello, world!\n",
    });

    expect(result.success).toBe(true);
  });

  it("rejects a coding lesson with neither a harness nor expected output", () => {
    const result = adminLessonSchema.safeParse({
      ...validLesson,
      testHarnessCode: "",
      expectedOutput: null,
    });

    expect(result.success).toBe(false);
  });

  it("accepts a valid quiz lesson", () => {
    const result = adminLessonSchema.safeParse({
      ...validLesson,
      lessonType: "QUIZ",
    });

    expect(result.success).toBe(true);
  });

  it("accepts an article lesson without code", () => {
    const result = adminLessonSchema.safeParse({
      ...validLesson,
      lessonType: "ARTICLE",
      starterCode: "",
      solutionCode: "",
      testHarnessCode: "",
    });

    expect(result.success).toBe(true);
  });

  it("rejects a coding lesson without starter code", () => {
    const result = adminLessonSchema.safeParse({
      ...validLesson,
      starterCode: "",
    });

    expect(result.success).toBe(false);
  });

  it("rejects an unknown lesson type", () => {
    const result = adminLessonSchema.safeParse({
      ...validLesson,
      lessonType: "VIDEO",
    });

    expect(result.success).toBe(false);
  });

  it("accepts an empty hints array", () => {
    const result = adminLessonSchema.safeParse({
      ...validLesson,
      hintsJson: [],
    });

    expect(result.success).toBe(true);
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


describe("adminQuizQuestionsSchema", () => {
  it("accepts a single-choice question", () => {
    const result = adminQuizQuestionsSchema.safeParse([
      {
        prompt: "What is Rust?",
        type: "SINGLE",
        options: ["A language", "A database"],
        correct: [0],
        explanation: "Rust is a programming language.",
      },
    ]);

    expect(result.success).toBe(true);
  });

  it("accepts a multiple-choice question", () => {
    const result = adminQuizQuestionsSchema.safeParse([
      {
        prompt: "Pick the valid types",
        type: "MULTIPLE",
        options: ["i32", "u8", "banana"],
        correct: [0, 1],
      },
    ]);

    expect(result.success).toBe(true);
  });

  it("rejects a single-choice question with many correct answers", () => {
    const result = adminQuizQuestionsSchema.safeParse([
      {
        prompt: "Pick one",
        type: "SINGLE",
        options: ["a", "b"],
        correct: [0, 1],
      },
    ]);

    expect(result.success).toBe(false);
  });

  it("rejects an out-of-range correct answer", () => {
    const result = adminQuizQuestionsSchema.safeParse([
      {
        prompt: "Pick one",
        type: "SINGLE",
        options: ["a", "b"],
        correct: [5],
      },
    ]);

    expect(result.success).toBe(false);
  });

  it("requires at least one question", () => {
    expect(adminQuizQuestionsSchema.safeParse([]).success).toBe(false);
  });
});

const validLearningPath = {
  slug: "rust-road",
  title: "Rust Road",
  description: "A guided route.",
  difficulty: "INTERMEDIATE" as const,
  orderIndex: 1,
  isPublished: true,
  courseIds: ["course-1", "course-2"],
};

describe("learning path schemas", () => {
  it("accepts a valid path with ordered courses", () => {
    expect(createLearningPathSchema.safeParse(validLearningPath).success).toBe(
      true,
    );
    expect(
      updateLearningPathSchema.safeParse({
        ...validLearningPath,
        id: "path-1",
      }).success,
    ).toBe(true);
  });

  it("requires at least one course", () => {
    expect(
      createLearningPathSchema.safeParse({
        ...validLearningPath,
        courseIds: [],
      }).success,
    ).toBe(false);
  });

  it("rejects duplicate courses in a path", () => {
    expect(
      createLearningPathSchema.safeParse({
        ...validLearningPath,
        courseIds: ["course-1", "course-1"],
      }).success,
    ).toBe(false);
  });

  it("requires an id when updating", () => {
    expect(
      updateLearningPathSchema.safeParse(validLearningPath).success,
    ).toBe(false);
  });
});
