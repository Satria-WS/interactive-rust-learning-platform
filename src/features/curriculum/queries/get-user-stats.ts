import { db } from "@/lib/db";

export interface UserStats {
  totalXp: number;
  totalLessonsCompleted: number;
  currentStreak: number;
  longestStreak: number | null;
  coursesProgress: Array<{
    courseId: string;
    courseTitle: string;
    lessonsTotal: number;
    lessonsCompleted: number;
    completionPercentage: number;
  }>;
}

export async function getUserStats(userId: string): Promise<UserStats> {
  const [user] = await db.user.findMany({
    where: { id: userId },
    select: { totalXp: true, currentStreak: true },
  });

  const completedProgress = await db.userLessonProgress.findMany({
    where: { userId, status: "COMPLETED" },
    include: {
      lesson: {
        include: {
          module: true,
        },
      },
    },
  });

  const recentSubmissions = await db.submissionLog.findMany({
    where: { userId, isPassed: true },
    orderBy: { createdAt: "asc" },
    take: 100,
  });

  let currentStreak = 0;
  let longestStreak = 0;
  const oneDayMs = 24 * 60 * 60 * 1000;

  for (let i = 0; i < recentSubmissions.length - 1; i++) {
    const daysDiff =
      (recentSubmissions[i + 1].createdAt.getTime() - recentSubmissions[i].createdAt.getTime()) /
      oneDayMs;

    if (daysDiff === 1) {
      currentStreak++;
      longestStreak = Math.max(longestStreak, currentStreak);
    } else if (daysDiff > 0.05 || daysDiff < 0) {
      break;
    }
  }

  const allCourses = await db.course.findMany({
    where: { isPublished: true },
    include: {
      modules: {
        orderBy: { orderIndex: "asc" },
        include: {
          lessons: {
            include: {
              lessonProgress: {
                where: { userId, status: "COMPLETED" },
                select: { id: true },
              },
            },
          },
        },
      },
    },
  });

  const coursesProgress = [];
  for (const course of allCourses) {
    let completedLessonsCount = 0;
    let totalLessonsCount = 0;

    for (const courseModule of course.modules) {
      for (const lesson of courseModule.lessons) {
        totalLessonsCount++;
        if (lesson.lessonProgress.length > 0) {
          completedLessonsCount++;
        }
      }
    }

    coursesProgress.push({
      courseId: course.id,
      courseTitle: course.title,
      lessonsTotal: totalLessonsCount,
      lessonsCompleted: completedLessonsCount,
      completionPercentage: Math.round((completedLessonsCount / totalLessonsCount) * 100),
    });
  }

  return {
    totalXp: user.totalXp || 0,
    totalLessonsCompleted: completedProgress.length,
    currentStreak,
    longestStreak,
    coursesProgress,
  };
}
