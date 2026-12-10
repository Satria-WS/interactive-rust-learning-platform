import { db } from "@/lib/db";

export async function getCoursesWithProgress(userId: string) {
  return db.course.findMany({
    where: { isPublished: true },
    orderBy: { orderIndex: "asc" },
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