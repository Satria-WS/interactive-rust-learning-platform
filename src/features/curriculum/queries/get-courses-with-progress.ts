import { db } from "@/lib/db";

export async function getCoursesWithProgress(userId: string) {
  return db.course.findMany({
    where: { isPublished: true },
    orderBy: { orderIndex: "asc" },
    include: {
      modules: {
        orderBy: { orderIndex: "asc" },
        include: {
          lessons: {
            orderBy: { orderIndex: "asc" },
            select: {
              id: true,
              slug: true,
              title: true,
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