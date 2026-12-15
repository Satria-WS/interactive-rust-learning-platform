import { cacheLife, cacheTag } from "next/cache";

import { db } from "@/lib/db";
import { userCacheTag } from "@/lib/cache-tags";
import { getActiveStreak } from "@/lib/streak";
import type { UserHeaderStats } from "@/types/user-header-stats";

export async function getUserHeaderStats(
  userId: string,
): Promise<UserHeaderStats> {
  "use cache";
  // Short lifetime: the header renders a streak that can roll over at midnight.
  cacheLife({ stale: 60, revalidate: 60, expire: 3600 });
  cacheTag(userCacheTag(userId));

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
