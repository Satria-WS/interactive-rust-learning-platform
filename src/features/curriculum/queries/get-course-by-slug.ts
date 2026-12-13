import { db } from "@/lib/db";

export async function getCourseBySlug(userId: string, slug: string) {
  return db.course.findFirst({
    where: { slug, isPublished: true },
    select: {
      id: true,
      slug: true,
      title: true,
      description: true,
      difficulty: true,
      orderIndex: true,
      modules: {
        orderBy: { orderIndex: "asc" },
        select: {
          id: true,
          title: true,
          description: true,
          orderIndex: true,
          lessons: {
            orderBy: { orderIndex: "asc" },
            select: {
              id: true,
              slug: true,
              title: true,
              lessonType: true,
              challengeDifficulty: true,
              xpReward: true,
              estimatedMinutes: true,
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
  });
}
