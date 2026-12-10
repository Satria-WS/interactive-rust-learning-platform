import { db } from "@/lib/db";

export type LessonNavigationItem = {
  slug: string;
  title: string;
  lessonType: string;
};

export type LessonNavigation = {
  previous: LessonNavigationItem | null;
  next: LessonNavigationItem | null;
  position: number;
  total: number;
};

type NavigationOptions = {
  includeUnpublished?: boolean;
};

export async function getLessonNavigation(
  slug: string,
  options: NavigationOptions = {},
): Promise<LessonNavigation> {
  const current = await db.lesson.findFirst({
    where: {
      slug,
      ...(options.includeUnpublished
        ? {}
        : { module: { course: { isPublished: true } } }),
    },
    select: {
      module: { select: { courseId: true } },
    },
  });
  if (!current) {
    return { previous: null, next: null, position: 0, total: 0 };
  }

  const lessons = await db.lesson.findMany({
    where: { module: { courseId: current.module.courseId } },
    orderBy: [{ module: { orderIndex: "asc" } }, { orderIndex: "asc" }],
    select: { slug: true, title: true, lessonType: true },
  });

  const index = lessons.findIndex((lesson) => lesson.slug === slug);
  if (index === -1) {
    return { previous: null, next: null, position: 0, total: 0 };
  }

  return {
    previous: index > 0 ? lessons[index - 1] : null,
    next: index < lessons.length - 1 ? lessons[index + 1] : null,
    position: index + 1,
    total: lessons.length,
  };
}
