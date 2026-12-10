import { db } from "@/lib/db";

type LessonLookupOptions = {
  includeUnpublished?: boolean;
};

export async function getLessonBySlug(
  userId: string,
  slug: string,
  options: LessonLookupOptions = {},
) {
  const lesson = await db.lesson.findFirst({
    where: {
      slug,
      ...(options.includeUnpublished
        ? {}
        : { module: { course: { isPublished: true } } }),
    },
    select: {
      id: true,
      slug: true,
      title: true,
      lessonType: true,
      contentMarkdown: true,
      starterCode: true,
      xpReward: true,
      estimatedMinutes: true,
      orderIndex: true,
      hintsJson: true,
      lessonProgress: {
        where: { userId },
        select: {
          savedCode: true,
          status: true,
          attemptsCount: true,
        },
      },
      module: {
        select: {
          id: true,
          title: true,
          orderIndex: true,
          course: {
            select: {
              id: true,
              slug: true,
              title: true,
              modules: {
                orderBy: { orderIndex: "asc" },
                select: {
                  id: true,
                  title: true,
                  orderIndex: true,
                  lessons: {
                    orderBy: { orderIndex: "asc" },
                    select: {
                      id: true,
                      slug: true,
                      title: true,
                      lessonType: true,
                      orderIndex: true,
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
    },
  });

  return lesson;
}
