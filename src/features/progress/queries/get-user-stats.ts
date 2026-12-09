import { db } from "@/lib/db";
import { getActiveStreak } from "@/lib/streak";

export interface UserStatsResponse {
  currentStreak: number;
  totalXp: number;
  completedLessons: number;
  longestStreak: number;
}

export async function getUserStats(userId: string): Promise<UserStatsResponse> {
  const [user, completedProgress, completedLessons] = await Promise.all([
    db.user.findUnique({
      where: { id: userId },
      select: { totalXp: true, currentStreak: true, lastActiveAt: true },
    }),
    db.userLessonProgress.findMany({
      where: { userId, status: "COMPLETED", completedAt: { not: null } },
      select: { completedAt: true },
    }),
    db.userLessonProgress.count({
      where: { userId, status: "COMPLETED" },
    }),
  ]);
  if (!user) throw new Error("User not found");

  const activeDays = [
    ...new Set(
      completedProgress.flatMap(({ completedAt }) =>
        completedAt
          ? [
              Date.UTC(
                completedAt.getUTCFullYear(),
                completedAt.getUTCMonth(),
                completedAt.getUTCDate(),
              ),
            ]
          : [],
      ),
    ),
  ].sort((a, b) => a - b);

  let longestStreak = 0;
  let streak = 0;
  let previousDay: number | undefined;
  for (const day of activeDays) {
    streak =
      previousDay !== undefined && day - previousDay === 86_400_000
        ? streak + 1
        : 1;
    longestStreak = Math.max(longestStreak, streak);
    previousDay = day;
  }

  return {
    currentStreak: getActiveStreak(user.currentStreak, user.lastActiveAt),
    totalXp: user.totalXp,
    completedLessons,
    longestStreak,
  };
}
