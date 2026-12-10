import { db } from "@/lib/db";

import {
  learningPathSelect,
  toLearningPathProgress,
} from "./learning-path-progress";

export async function getLearningPathBySlug(userId: string, slug: string) {
  const path = await db.learningPath.findFirst({
    where: { slug, isPublished: true },
    select: learningPathSelect(userId),
  });

  return path ? toLearningPathProgress(path) : null;
}
