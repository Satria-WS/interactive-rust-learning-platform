import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import { LearningPathCard } from "./learning-path-card";
import type { LearningPathProgress } from "../types/learning-path.types";

function makePath(overrides: Partial<LearningPathProgress> = {}): LearningPathProgress {
  return {
    id: "path-1",
    slug: "rust-basics",
    title: "Rust Basics",
    description: "Learn the fundamentals of Rust.",
    difficulty: "BEGINNER",
    courseCount: 1,
    lessonCount: 2,
    completedLessons: 0,
    completedCourses: 0,
    totalMinutes: 30,
    percentage: 0,
    isComplete: false,
    courses: [
      {
        id: "course-1",
        slug: "rust-fundamentals",
        title: "Rust Fundamentals",
        description: "Core language concepts.",
        difficulty: "BEGINNER",
        lessons: [
          {
            slug: "first-lesson",
            title: "First Lesson",
            estimatedMinutes: 15,
            status: "NOT_STARTED",
          },
          {
            slug: "second-lesson",
            title: "Second Lesson",
            estimatedMinutes: 15,
            status: "NOT_STARTED",
          },
        ],
        position: 1,
        lessonCount: 2,
        completedLessons: 0,
        totalMinutes: 30,
        percentage: 0,
        isComplete: false,
        nextLesson: { slug: "first-lesson", title: "First Lesson" },
      },
    ],
    nextLesson: {
      courseSlug: "rust-fundamentals",
      courseTitle: "Rust Fundamentals",
      lessonSlug: "first-lesson",
      lessonTitle: "First Lesson",
    },
    ...overrides,
  };
}

describe("LearningPathCard", () => {
  it("renders the Start path CTA for a path with no progress", () => {
    const html = renderToStaticMarkup(<LearningPathCard path={makePath()} />);
    expect(html).toContain("Start path");
    expect(html).toContain("href=\"/workspace/first-lesson\"");
    expect(html).toContain("href=\"/paths/rust-basics\"");
    expect(html).not.toContain("View path");
  });

  it("switches the CTA to Continue path when lessons are completed", () => {
    const html = renderToStaticMarkup(
      <LearningPathCard path={makePath({ completedLessons: 1 })} />,
    );
    expect(html).toContain("Continue path");
    expect(html).not.toContain("Start path");
  });

  it("shows the completion badge and no workspace link when the path is complete", () => {
    const html = renderToStaticMarkup(
      <LearningPathCard
        path={makePath({
          completedLessons: 2,
          completedCourses: 1,
          percentage: 100,
          isComplete: true,
          nextLesson: null,
        })}
      />,
    );
    expect(html).toContain("Path complete");
    expect(html).not.toContain("/workspace/");
  });

  it("shows the empty-course state message when the path has no published courses", () => {
    const html = renderToStaticMarkup(
      <LearningPathCard
        path={makePath({
          courseCount: 0,
          lessonCount: 0,
          nextLesson: null,
          isComplete: false,
        })}
      />,
    );
    expect(html).toContain("No published courses yet");
  });

  it("shows the no-lesson state message when courses exist but have no lessons", () => {
    const html = renderToStaticMarkup(
      <LearningPathCard
        path={makePath({
          lessonCount: 0,
          nextLesson: null,
          isComplete: false,
        })}
      />,
    );
    expect(html).toContain("No lessons available yet");
  });
});