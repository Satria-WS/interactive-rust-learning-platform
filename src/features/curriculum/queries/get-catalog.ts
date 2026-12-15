import { cacheLife, cacheTag } from "next/cache";

import { db } from "@/lib/db";
import { CURRICULUM_TAG, userCacheTag } from "@/lib/cache-tags";

type CatalogFilters = {
  query?: string;
  difficulty?: "BEGINNER" | "INTERMEDIATE" | "ADVANCED";
};

export async function getCatalog(userId: string, filters: CatalogFilters) {
  "use cache";
  cacheLife("minutes");
  cacheTag(CURRICULUM_TAG);
  cacheTag(userCacheTag(userId));

  const query = filters.query?.trim();

  const courses = await db.course.findMany({
    where: {
      isPublished: true,
      ...(filters.difficulty ? { difficulty: filters.difficulty } : {}),
      ...(query
        ? {
            OR: [
              { title: { contains: query } },
              { description: { contains: query } },
              {
                modules: {
                  some: {
                    lessons: { some: { title: { contains: query } } },
                  },
                },
              },
            ],
          }
        : {}),
    },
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
          orderIndex: true,
          lessons: {
            orderBy: { orderIndex: "asc" },
            select: {
              id: true,
              slug: true,
              title: true,
              lessonType: true,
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

  return courses.map((course) => {
    const lessons = course.modules.flatMap((module) => module.lessons);
    const completedLessons = lessons.filter(
      (lesson) => lesson.lessonProgress[0]?.status === "COMPLETED",
    ).length;
    const nextLesson =
      lessons.find(
        (lesson) => lesson.lessonProgress[0]?.status !== "COMPLETED",
      ) ??
      lessons[0] ??
      null;

    return {
      ...course,
      lessonCount: lessons.length,
      totalMinutes: lessons.reduce(
        (total, lesson) => total + lesson.estimatedMinutes,
        0,
      ),
      completedLessons,
      percentage: lessons.length
        ? Math.round((completedLessons / lessons.length) * 100)
        : 0,
      nextLesson,
    };
  });
}
