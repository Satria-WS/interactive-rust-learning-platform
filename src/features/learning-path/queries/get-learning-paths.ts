import { db } from "@/lib/db";

import {
  learningPathSelect,
  toLearningPathProgress,
} from "./learning-path-progress";

export async function getLearningPaths(userId: string) {
  const paths = await db.learningPath.findMany({
    where: { isPublished: true },
    orderBy: [{ orderIndex: "asc" }, { title: "asc" }],
    select: learningPathSelect(userId),
  });

  return paths.map(toLearningPathProgress);
}
