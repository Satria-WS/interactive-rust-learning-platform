import { describe, expect, it } from "vitest";

import type { PathCourseInput } from "../types/learning-path.types";
import { computeLearningPathProgress } from "./learning-path-progress";

function makeCourse(
  overrides: Partial<PathCourseInput> & { id: string },
): PathCourseInput {
  return {
    slug: overrides.id,
    title: overrides.id,
    description: `${overrides.id} description`,
    difficulty: "BEGINNER",
    lessons: [],
    ...overrides,
  };
}

const pathMeta = {
  id: "path-1",
  slug: "rust-developer",
  title: "Rust Developer",
  description: "A guided route.",
  difficulty: "INTERMEDIATE" as const,
};

describe("computeLearningPathProgress", () => {
  it("sums lesson progress and minutes across every course in order", () => {
    const progress = computeLearningPathProgress({
      ...pathMeta,
      courses: [
        makeCourse({
          id: "course-a",
          lessons: [
            {
              slug: "a-1",
              title: "A1",
              estimatedMinutes: 5,
              status: "COMPLETED",
            },
            {
              slug: "a-2",
              title: "A2",
              estimatedMinutes: 10,
              status: "NOT_STARTED",
            },
          ],
        }),
        makeCourse({
          id: "course-b",
          lessons: [
            {
              slug: "b-1",
              title: "B1",
              estimatedMinutes: 7,
              status: "COMPLETED",
            },
          ],
        }),
      ],
    });

    expect(progress.courseCount).toBe(2);
    expect(progress.lessonCount).toBe(3);
    expect(progress.completedLessons).toBe(2);
    expect(progress.completedCourses).toBe(1);
    expect(progress.totalMinutes).toBe(22);
    expect(progress.percentage).toBe(67);
    expect(progress.isComplete).toBe(false);

    expect(progress.courses[0]).toMatchObject({
      slug: "course-a",
      position: 1,
      lessonCount: 2,
      completedLessons: 1,
      totalMinutes: 15,
      percentage: 50,
      isComplete: false,
      nextLesson: { slug: "a-2", title: "A2" },
    });
    expect(progress.courses[1]).toMatchObject({
      slug: "course-b",
      position: 2,
      percentage: 100,
      isComplete: true,
      nextLesson: null,
    });
  });

  it("points at the first incomplete lesson in path order", () => {
    const progress = computeLearningPathProgress({
      ...pathMeta,
      courses: [
        makeCourse({
          id: "done",
          lessons: [
            { slug: "d-1", title: "Done", estimatedMinutes: 5, status: "COMPLETED" },
          ],
        }),
        makeCourse({
          id: "current",
          lessons: [
            {
              slug: "c-1",
              title: "Current",
              estimatedMinutes: 5,
              status: "IN_PROGRESS",
            },
          ],
        }),
        makeCourse({
          id: "later",
          lessons: [
            { slug: "l-1", title: "Later", estimatedMinutes: 5, status: "NOT_STARTED" },
          ],
        }),
      ],
    });

    expect(progress.nextLesson).toEqual({
      courseSlug: "current",
      courseTitle: "current",
      lessonSlug: "c-1",
      lessonTitle: "Current",
    });
  });

  it("preserves the given course order for positions", () => {
    const progress = computeLearningPathProgress({
      ...pathMeta,
      courses: [
        makeCourse({ id: "second-in-catalog" }),
        makeCourse({ id: "first-in-catalog" }),
      ],
    });

    expect(progress.courses.map((course) => course.slug)).toEqual([
      "second-in-catalog",
      "first-in-catalog",
    ]);
    expect(progress.courses.map((course) => course.position)).toEqual([1, 2]);
  });

  it("handles an empty path without dividing by zero", () => {
    const progress = computeLearningPathProgress({ ...pathMeta, courses: [] });

    expect(progress).toMatchObject({
      courseCount: 0,
      lessonCount: 0,
      completedLessons: 0,
      completedCourses: 0,
      totalMinutes: 0,
      percentage: 0,
      isComplete: false,
      nextLesson: null,
    });
  });

  it("marks a path complete only when every lesson is complete", () => {
    const progress = computeLearningPathProgress({
      ...pathMeta,
      courses: [
        makeCourse({
          id: "course-a",
          lessons: [
            { slug: "a-1", title: "A1", estimatedMinutes: 5, status: "COMPLETED" },
            { slug: "a-2", title: "A2", estimatedMinutes: 5, status: "COMPLETED" },
          ],
        }),
      ],
    });

    expect(progress.percentage).toBe(100);
    expect(progress.isComplete).toBe(true);
    expect(progress.nextLesson).toBeNull();
    expect(progress.courses[0].isComplete).toBe(true);
  });
});
