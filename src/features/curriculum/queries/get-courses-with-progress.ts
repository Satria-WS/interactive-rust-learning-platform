import { cacheLife, cacheTag } from "next/cache";

import { db } from "@/lib/db";
import { CURRICULUM_TAG, userCacheTag } from "@/lib/cache-tags";

export async function getCoursesWithProgress(userId: string) {
  "use cache";
  cacheLife("minutes");
  cacheTag(CURRICULUM_TAG);
  cacheTag(userCacheTag(userId));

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