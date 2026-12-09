import { db } from "@/lib/db";

export async function getLessonBySlug(userId: string, slug: string) {
  const lesson = await db.lesson.findUnique({
    where: { slug },
    select: {
      id: true,
      slug: true,
      title: true,
      lessonType: true,
      contentMarkdown: true,
      starterCode: true,
      xpReward: true,
      orderIndex: true,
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