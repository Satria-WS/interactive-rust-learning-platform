import type { Prisma } from "@prisma/client";

export type AdminCourse = Prisma.CourseGetPayload<{
  include: {
    modules: {
      include: {
        lessons: true;
      };
    };
  };
}>;

export type AdminLesson = Prisma.LessonGetPayload<{
  include: {
    module: { include: { course: true; lessons: true } };
    lessonProgress: true;
    submissionLogs: true;
  };
}>;