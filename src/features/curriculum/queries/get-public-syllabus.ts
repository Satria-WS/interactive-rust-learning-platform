import { db } from "@/lib/db";

export type PublicSyllabusLesson = {
  id: string;
  title: string;
  lessonType: string;
  estimatedMinutes: number;
};

export type PublicSyllabusModule = {
  id: string;
  title: string;
  description: string;
  lessons: PublicSyllabusLesson[];
};

export type PublicSyllabusCourse = {
  id: string;
  slug: string;
  title: string;
  description: string;
  difficulty: string;
  modules: PublicSyllabusModule[];
};

export async function getPublicSyllabus(): Promise<PublicSyllabusCourse[]> {
  return db.course.findMany({
    where: { isPublished: true },
    orderBy: { orderIndex: "asc" },
    select: {
      id: true,
      slug: true,
      title: true,
      description: true,
      difficulty: true,
      modules: {
        orderBy: { orderIndex: "asc" },
        select: {
          id: true,
          title: true,
          description: true,
          lessons: {
            orderBy: { orderIndex: "asc" },
            select: {
              id: true,
              title: true,
              lessonType: true,
              estimatedMinutes: true,
            },
          },
        },
      },
    },
  });
}
