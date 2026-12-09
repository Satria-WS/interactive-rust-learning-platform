import { db } from "@/lib/db";

export interface UserStatsResponse {
  currentStreak: number;
  totalXp: number;
  completedLessons: number;
  longestStreak: number | null;
}

export async function getUserStats(userId: string): Promise<UserStatsResponse> {
  const user = await db.user.findUnique({
    where: { id: userId },
    select: { totalXp: true },
  });
  if (!user) throw new Error("User not found");
  
  // Get all completed lesson progress for this user
  const completedProgress = await db.userLessonProgress.findMany({
    where: {
      userId,
      status: "COMPLETED",
    },
    orderBy: {
      completedAt: "desc",
    },
  });

  // Calculate current streak (consecutive daily completions in last 30 days)
  const today = new Date();
  let currentStreak = 0;
  let lastCompletionDate = null;

  // Sort by date ascending for streak calculation
  const sortedCompletions = completedProgress.sort((a, b) => {
    if (!a.completedAt || !b.completedAt) return 0;
    return new Date(a.completedAt).getTime() - new Date(b.completedAt).getTime();
  });

  // Check for consecutive daily completions in last 30 days
  const thirtyDaysAgo = new Date(today.getTime() - 30 * 24 * 60 * 60 * 1000);

  for (const completion of sortedCompletions) {
    if (!completion.completedAt) continue;

    const date = new Date(completion.completedAt);
    
    // Only count completions in the last 30 days
    if (date < thirtyDaysAgo) break;

    // Check if this is consecutive daily completion
    if (lastCompletionDate !== null) {
      const dayDiff = Math.floor((date.getTime() - lastCompletionDate.getTime()) / (1000 * 60 * 60 * 24));
      
      if (dayDiff === 1) {
        currentStreak++;
      } else if (dayDiff > 1) {
        // Non-consecutive, reset streak
        currentStreak = 0;
      }
    } else {
      // First completion in streak
      currentStreak = 1;
    }

    lastCompletionDate = date;
  }

  // Get total completed lessons count
  const totalCompleted = await db.userLessonProgress.count({
    where: { userId, status: "COMPLETED" },
  });

  return {
    currentStreak,
    totalXp: user.totalXp,
    completedLessons: totalCompleted,
    longestStreak: null, // Would need separate logic to find historical max
  };
}
