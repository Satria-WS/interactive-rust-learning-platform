import { cacheLife, cacheTag } from "next/cache";

import { db } from "@/lib/db";
import { CURRICULUM_TAG, userCacheTag } from "@/lib/cache-tags";

export async function getCourseBySlug(userId: string, slug: string) {
  "use cache";
  cacheLife("minutes");
  cacheTag(CURRICULUM_TAG);
  cacheTag(userCacheTag(userId));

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
