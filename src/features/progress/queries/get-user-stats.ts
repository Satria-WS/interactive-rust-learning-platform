import { db } from "@/lib/db";
import { getActiveStreak, millisecondsPerDay } from "@/lib/streak";
import { getLevelProgress, type LevelProgress } from "@/lib/gamification";

export interface UserAchievementSummary {
  slug: string;
  title: string;
  icon: string;
  description: string;
  xpReward: number;
  awardedAt: Date;
}

export interface DailyActivitySummary {
  date: Date;
  xpEarned: number;
  streakCount: number;
}

export interface UserStatsResponse {
  currentStreak: number;
  totalXp: number;
  completedLessons: number;
  longestStreak: number;
  level: number;
  levelProgress: LevelProgress;
  xpEarnedLast30Days: number;
  achievements: UserAchievementSummary[];
  unlockedAchievementCount: number;
  activityCalendar: DailyActivitySummary[];
}

export async function getUserStats(userId: string): Promise<UserStatsResponse> {
  const [user, completedProgress, achievements, activities] = await Promise.all([
    db.user.findUnique({
      where: { id: userId },
      select: {
        totalXp: true,
        currentStreak: true,
        lastActiveAt: true,
      },
    }),
    db.userLessonProgress.findMany({
      where: { userId, status: "COMPLETED", completedAt: { not: null } },
      select: { completedAt: true },
    }),
    db.userAchievement.findMany({
      where: { userId },
      orderBy: { awardedAt: "desc" },
      select: {
        awardedAt: true,
        achievement: {
          select: {
            slug: true,
            title: true,
            icon: true,
            description: true,
            xpReward: true,
          },
        },
      },
    }),
    db.userDailyActivity.findMany({
      where: { userId },
      orderBy: { date: "desc" },
      take: 30,
      select: { date: true, xpEarned: true, streakCount: true },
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
    if (previousDay !== undefined && day - previousDay === millisecondsPerDay) {
      streak++;
    } else {
      streak = 1;
    }
    longestStreak = Math.max(longestStreak, streak);
    previousDay = day;
  }

  const levelProgress = getLevelProgress(user.totalXp);

  return {
    // The persisted streak goes stale once a day is skipped, so every reader
    // uses the derived value instead of `user.currentStreak`.
    currentStreak: getActiveStreak(
      user.currentStreak,
      user.lastActiveAt,
      new Date(),
    ),
    totalXp: user.totalXp,
    completedLessons: completedProgress.length,
    longestStreak: Math.max(longestStreak, user.currentStreak),
    level: levelProgress.level,
    levelProgress,
    xpEarnedLast30Days: activities.reduce(
      (sum, activity) => sum + activity.xpEarned,
      0,
    ),
    achievements: achievements.map((entry) => ({
      slug: entry.achievement.slug,
      title: entry.achievement.title,
      icon: entry.achievement.icon,
      description: entry.achievement.description,
      xpReward: entry.achievement.xpReward,
      awardedAt: entry.awardedAt,
    })),
    unlockedAchievementCount: achievements.length,
    activityCalendar: activities,
  };
}
