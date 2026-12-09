import { db } from "@/lib/db";

export async function getRecentSubmissions(userId: string, limit = 10) {
  if (!Number.isInteger(limit) || limit < 1) {
    throw new Error("Submission limit must be a positive integer.");
  }

  return db.submissionLog.findMany({
    where: { userId },
    orderBy: { createdAt: "desc" },
    take: Math.min(limit, 50),
    select: {
      id: true,
      isPassed: true,
      createdAt: true,
      lesson: {
        select: {
          slug: true,
          title: true,
        },
      },
    },
  });
}
