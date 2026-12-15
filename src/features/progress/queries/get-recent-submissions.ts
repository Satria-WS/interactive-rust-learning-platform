import { cacheLife, cacheTag } from "next/cache";

import { db } from "@/lib/db";
import { userCacheTag } from "@/lib/cache-tags";
import {
  countTestResults,
  type RustTestResult,
  type RustTestStatus,
} from "@/lib/cargo-test";

function normalizeTestResults(value: unknown): RustTestResult[] {
  if (!Array.isArray(value)) return [];

  return value.flatMap((entry) => {
    if (
      typeof entry !== "object" ||
      entry === null ||
      !("name" in entry) ||
      typeof entry.name !== "string" ||
      !("status" in entry) ||
      !["passed", "failed", "ignored"].includes(String(entry.status))
    ) {
      return [];
    }

    return [{
      name: entry.name,
      status: entry.status as RustTestStatus,
    }];
  });
}

export async function getRecentSubmissions(userId: string, limit = 10) {
  "use cache";
  cacheLife("minutes");
  cacheTag(userCacheTag(userId));

  if (!Number.isInteger(limit) || limit < 1) {
    throw new Error("Submission limit must be a positive integer.");
  }

  const submissions = await db.submissionLog.findMany({
    where: { userId },
    orderBy: { createdAt: "desc" },
    distinct: ["lessonId"],
    take: Math.min(limit, 50),
    select: {
      id: true,
      isPassed: true,
      createdAt: true,
      executionTimeMs: true,
      testResultsJson: true,
      lesson: {
        select: {
          slug: true,
          title: true,
          module: {
            select: {
              title: true,
              course: {
                select: {
                  title: true,
                },
              },
            },
          },
          lessonProgress: {
            where: { userId },
            select: {
              status: true,
            },
          },
        },
      },
    },
  });

  return submissions.map((submission) => {
    const tests = normalizeTestResults(submission.testResultsJson);
    return {
      ...submission,
      tests,
      testCounts: countTestResults(tests),
    };
  });
}
