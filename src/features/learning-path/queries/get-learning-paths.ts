import { cacheLife, cacheTag } from "next/cache";

import { db } from "@/lib/db";
import { CURRICULUM_TAG, userCacheTag } from "@/lib/cache-tags";

import {
  learningPathSelect,
  toLearningPathProgress,
} from "./learning-path-progress";

export async function getLearningPaths(userId: string) {
  "use cache";
  cacheLife("minutes");
  cacheTag(CURRICULUM_TAG);
  cacheTag(userCacheTag(userId));

  const paths = await db.learningPath.findMany({
    where: { isPublished: true },
    orderBy: [{ orderIndex: "asc" }, { title: "asc" }],
    select: learningPathSelect(userId),
  });

  return paths.map(toLearningPathProgress);
}
