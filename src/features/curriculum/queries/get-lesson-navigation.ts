import { db } from "@/lib/db";
import type { LessonNavigation } from "@/types/lesson-navigation";

type NavigationOptions = {
  includeUnpublished?: boolean;
  /** Course id from the already-authorized lesson read, to avoid a second lookup. */
  courseId?: string;
};

export async function getLessonNavigation(
  slug: string,
  options: NavigationOptions = {},
): Promise<LessonNavigation> {
  let courseId = options.courseId;

  if (!courseId) {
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
    courseId = current.module.courseId;
  }

  const lessons = await db.lesson.findMany({
    where: { module: { courseId } },
    orderBy: [{ module: { orderIndex: "asc" } }, { orderIndex: "asc" }],
    select: { slug: true, title: true, lessonType: true },
  });

  const index = lessons.findIndex((lesson) => lesson.slug === slug);
  if (index === -1) {
    return { previous: null, next: null, position: 0, total: 0, lessons };
  }

  return {
    previous: index > 0 ? lessons[index - 1] : null,
    next: index < lessons.length - 1 ? lessons[index + 1] : null,
    position: index + 1,
    total: lessons.length,
    lessons,
  };
}
