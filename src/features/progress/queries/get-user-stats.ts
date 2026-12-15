import { cacheLife, cacheTag } from "next/cache";

import { db } from "@/lib/db";
import { userCacheTag } from "@/lib/cache-tags";
import { getActiveStreak } from "@/lib/streak";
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
  "use cache";
  cacheLife("minutes");
  cacheTag(userCacheTag(userId));

  const [user, completedLessons, achievements, activities] = await Promise.all([
    db.user.findUnique({
      where: { id: userId },
      select: {
        totalXp: true,
        currentStreak: true,
        longestStreak: true,
        lastActiveAt: true,
      },
    }),
    db.userLessonProgress.count({
      where: { userId, status: "COMPLETED" },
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
    completedLessons,
    longestStreak: user.longestStreak,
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
