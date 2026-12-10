import type { Prisma } from "@prisma/client";

import type {
  LearningPathProgress,
  PathCourseInput,
  PathCourseProgress,
  PathDifficulty,
  PathNextLesson,
} from "../types/learning-path.types";

type LearningPathMeta = {
  id: string;
  slug: string;
  title: string;
  description: string;
  difficulty: PathDifficulty;
};

/**
 * Courses are expected in path order (the query orders `PathCourse.orderIndex`).
 * Progress is derived from lesson statuses so a path never stores its own counters.
 */
export function computeLearningPathProgress(
  path: LearningPathMeta & { courses: PathCourseInput[] },
): LearningPathProgress {
  const courses: PathCourseProgress[] = path.courses.map((course, index) => {
    const completedLessons = course.lessons.filter(
      (lesson) => lesson.status === "COMPLETED",
    ).length;
    const lessonCount = course.lessons.length;
    const totalMinutes = course.lessons.reduce(
      (total, lesson) => total + lesson.estimatedMinutes,
      0,
    );
    const percentage = percentageOf(completedLessons, lessonCount);
    const nextLesson =
      course.lessons.find((lesson) => lesson.status !== "COMPLETED") ?? null;

    return {
      ...course,
      position: index + 1,
      lessonCount,
      completedLessons,
      totalMinutes,
      percentage,
      isComplete: lessonCount > 0 && completedLessons === lessonCount,
      nextLesson: nextLesson
        ? { slug: nextLesson.slug, title: nextLesson.title }
        : null,
    };
  });

  const lessonCount = courses.reduce((total, course) => total + course.lessonCount, 0);
  const completedLessons = courses.reduce(
    (total, course) => total + course.completedLessons,
    0,
  );
  const totalMinutes = courses.reduce(
    (total, course) => total + course.totalMinutes,
    0,
  );
  const percentage = percentageOf(completedLessons, lessonCount);

  return {
    ...path,
    courseCount: courses.length,
    lessonCount,
    completedLessons,
    completedCourses: courses.filter((course) => course.isComplete).length,
    totalMinutes,
    percentage,
    isComplete: lessonCount > 0 && percentage === 100,
    courses,
    nextLesson: findNextLesson(courses),
  };
}

function percentageOf(completed: number, total: number): number {
  return total > 0 ? Math.round((completed / total) * 100) : 0;
}

function findNextLesson(courses: PathCourseProgress[]): PathNextLesson | null {
  for (const course of courses) {
    if (course.nextLesson) {
      return {
        courseSlug: course.slug,
        courseTitle: course.title,
        lessonSlug: course.nextLesson.slug,
        lessonTitle: course.nextLesson.title,
      };
    }
  }

  return null;
}

/**
 * Selects everything the path pages need in path order, including the current
 * user's lesson progress for each course. Unpublished courses are filtered out
 * before rendering so drafts never leak into the learner view.
 */
export function learningPathSelect(userId: string) {
  return {
    id: true,
    slug: true,
    title: true,
    description: true,
    difficulty: true,
    orderIndex: true,
    courses: {
      orderBy: { orderIndex: "asc" },
      select: {
        orderIndex: true,
        course: {
          select: {
            id: true,
            slug: true,
            title: true,
            description: true,
            difficulty: true,
            isPublished: true,
            modules: {
              orderBy: { orderIndex: "asc" },
              select: {
                lessons: {
                  orderBy: { orderIndex: "asc" },
                  select: {
                    slug: true,
                    title: true,
                    estimatedMinutes: true,
                    lessonProgress: {
                      where: { userId },
                      select: { status: true },
                    },
                  },
                },
              },
            },
          },
        },
      },
    },
  } satisfies Prisma.LearningPathSelect;
}

export type LearningPathRecord = Prisma.LearningPathGetPayload<{
  select: ReturnType<typeof learningPathSelect>;
}>;

export function toLearningPathProgress(
  path: LearningPathRecord,
): LearningPathProgress {
  return computeLearningPathProgress({
    id: path.id,
    slug: path.slug,
    title: path.title,
    description: path.description,
    difficulty: path.difficulty,
    courses: path.courses
      .filter((entry) => entry.course.isPublished)
      .map((entry) => ({
        id: entry.course.id,
        slug: entry.course.slug,
        title: entry.course.title,
        description: entry.course.description,
        difficulty: entry.course.difficulty,
        lessons: entry.course.modules.flatMap((module) =>
          module.lessons.map((lesson) => ({
            slug: lesson.slug,
            title: lesson.title,
            estimatedMinutes: lesson.estimatedMinutes,
            status: lesson.lessonProgress[0]?.status ?? "NOT_STARTED",
          })),
        ),
      })),
  });
}
