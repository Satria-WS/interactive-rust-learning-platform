import { cacheLife, cacheTag } from "next/cache";

import { db } from "@/lib/db";
import { CURRICULUM_TAG, userCacheTag } from "@/lib/cache-tags";

export type AchievementCatalogEntry = {
  slug: string;
  title: string;
  description: string;
  icon: string;
  xpReward: number;
  unlockedAt: Date | null;
};

export async function getAchievementCatalog(
  userId: string,
): Promise<AchievementCatalogEntry[]> {
  "use cache";
  cacheLife("minutes");
  cacheTag(CURRICULUM_TAG);
  cacheTag(userCacheTag(userId));

  const achievements = await db.achievement.findMany({
    orderBy: [{ title: "asc" }],
    select: {
      slug: true,
      title: true,
      description: true,
      icon: true,
      xpReward: true,
      userAchievements: {
        where: { userId },
        select: { awardedAt: true },
      },
    },
  });

  return achievements.map((achievement) => ({
    slug: achievement.slug,
    title: achievement.title,
    description: achievement.description,
    icon: achievement.icon,
    xpReward: achievement.xpReward,
    unlockedAt: achievement.userAchievements[0]?.awardedAt ?? null,
  }));
}
