import { db } from "@/lib/db";

export interface RecentSubmissionWithMetadata {
  id: string;
  userId: string;
  userName: string;
  userEmail: string;
  lessonSlug: string;
  lessonTitle: string;
  courseTitle: string;
  submittedCodeLength: number;
  stdoutLength: number;
  stderrLength: number;
  isPassed: boolean;
  passed: boolean;
  executionTimeMs: number;
  createdAt: Date;
  statusEmoji: string;
  lessonLink: string;
}

export async function getRecentSubmissions(limit = 50) {
  const submissions = await db.submissionLog.findMany({
    orderBy: { createdAt: "desc" },
    take: limit,
    include: {
      lesson: {
        include: {
          module: {
            include: {
              course: true,
            },
          },
        },
      },
      user: true,
    },
  });

  return submissions.map((sub) => {
    const passed = sub.isPassed;
    const statusEmoji = passed ? "✅" : "❌";
    const lessonTitle = sub.lesson.title || sub.lesson.slug;
    // Try to get course title, otherwise module title
    const courseTitle = sub.lesson.module.course.title;

    return {
      id: sub.id,
      userId: sub.userId,
      userName: sub.user.name || sub.user.email,
      userEmail: sub.user.email,
      lessonSlug: sub.lesson.slug,
      lessonTitle,
      courseTitle,
      submittedCodeLength: sub.submittedCode?.length || 0,
      stdoutLength: sub.stdout ? sub.stdout.length : 0,
      stderrLength: sub.stderr ? sub.stderr.length : 0,
      isPassed: sub.isPassed,
      passed: sub.isPassed,
      executionTimeMs: sub.executionTimeMs || 0,
      createdAt: sub.createdAt,
      statusEmoji,
      lessonLink: `/lesson/${sub.lesson.slug}`,
    };
  });
}
