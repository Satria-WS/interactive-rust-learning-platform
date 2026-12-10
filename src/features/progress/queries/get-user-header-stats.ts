import { db } from "@/lib/db";
import { getActiveStreak } from "@/lib/streak";

export type UserHeaderStats = {
  totalXp: number;
  currentStreak: number;
};

export async function getUserHeaderStats(
  userId: string,
): Promise<UserHeaderStats> {
  const user = await db.user.findUnique({
    where: { id: userId },
    select: { totalXp: true, currentStreak: true, lastActiveAt: true },
  });

  if (!user) {
    return { totalXp: 0, currentStreak: 0 };
  }

  return {
    totalXp: user.totalXp,
    currentStreak: getActiveStreak(
      user.currentStreak,
      user.lastActiveAt,
      new Date(),
    ),
  };
}
