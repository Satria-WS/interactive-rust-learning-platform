import { cacheLife, cacheTag } from "next/cache";

import { db } from "@/lib/db";
import { CURRICULUM_TAG, userCacheTag } from "@/lib/cache-tags";

import {
  learningPathSelect,
  toLearningPathProgress,
} from "./learning-path-progress";

export async function getLearningPathBySlug(userId: string, slug: string) {
  "use cache";
  cacheLife("minutes");
  cacheTag(CURRICULUM_TAG);
  cacheTag(userCacheTag(userId));

  const path = await db.learningPath.findFirst({
    where: { slug, isPublished: true },
    select: learningPathSelect(userId),
  });

  return path ? toLearningPathProgress(path) : null;
}
