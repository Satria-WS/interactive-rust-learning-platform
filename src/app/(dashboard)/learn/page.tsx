import Link from "next/link";
import { headers } from "next/headers";
import { notFound } from "next/navigation";
import { ArrowRight, BookOpen, Flame, Sparkles, Trophy } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DifficultyBadge } from "@/components/ui/difficulty-badge";
import { EmptyState } from "@/components/ui/empty-state";
import { LessonTypeBadge } from "@/components/ui/lesson-type-badge";
import { PageContainer } from "@/components/ui/page-container";
import { PageHeader } from "@/components/ui/page-header";
import { Progress } from "@/components/ui/progress";
import { StatCard } from "@/components/ui/stat-card";
import { auth } from "@/lib/auth";
import { getCoursesWithProgress } from "@/features/curriculum/queries/get-courses-with-progress";
import { getRecentSubmissions } from "@/features/progress/queries/get-recent-submissions";
import { getUserStats } from "@/features/progress/queries/get-user-stats";

export const instant = false;

export const metadata = {
  title: "Learn",
};

export default async function LearnPage() {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) notFound();

  const [stats, courses, recentSubmissions] = await Promise.all([
    getUserStats(session.user.id),
    getCoursesWithProgress(session.user.id),
    getRecentSubmissions(session.user.id, 8),
  ]);

  const allLessons = courses.flatMap((course) =>
    course.modules.flatMap((module) =>
      module.lessons.map((lesson) => ({ course, module, lesson })),
    ),
  );
  const nextLesson = allLessons.find(
    ({ lesson }) => lesson.lessonProgress[0]?.status !== "COMPLETED",
  );
  const firstLesson = allLessons[0];
  const allComplete = allLessons.length > 0 && !nextLesson;

  return (
    <PageContainer size="wide" className="space-y-8 py-10">
      <PageHeader
        eyebrow={`Welcome back, ${session.user.name}`}
        title="Your learning dashboard"
        description="Pick up where you left off, or review a course you have already started."
        actions={
          nextLesson ? (
            <Button asChild>
              <Link href={`/workspace/${nextLesson.lesson.slug}`}>
                Continue learning
                <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
          ) : null
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          label="Level"
          value={stats.levelProgress.level}
          hint={`${stats.levelProgress.xpIntoLevel}/${stats.levelProgress.xpForNextLevel} XP to level ${stats.levelProgress.level + 1}`}
          icon={<Trophy />}
        />
        <StatCard
          label="Total XP"
          value={stats.totalXp}
          hint={`+${stats.xpEarnedLast30Days} in the last 30 days`}
          icon={<Sparkles />}
        />
        <StatCard
          label="Streak"
          value={`${stats.currentStreak} days`}
          hint={`Best run: ${stats.longestStreak} days`}
          icon={<Flame />}
        />
        <StatCard
          label="Lessons"
          value={stats.completedLessons}
          hint={`${stats.unlockedAchievementCount} achievements unlocked`}
          icon={<BookOpen />}
        />
      </div>

      {nextLesson ? (
        <Card className="overflow-hidden border-brand/20">
          <CardContent className="flex flex-wrap items-center justify-between gap-5 bg-brand-soft/60 p-6">
            <div className="min-w-0">
              <p className="text-xs font-semibold uppercase tracking-wide text-brand">
                Next up
              </p>
              <h2 className="mt-1 text-xl font-bold text-foreground">
                {nextLesson.lesson.title}
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">
                {nextLesson.course.title} · {nextLesson.module.title}
              </p>
              <div className="mt-3 flex flex-wrap items-center gap-2">
                <LessonTypeBadge type={nextLesson.lesson.lessonType} />
                <Badge variant="outline">
                  {nextLesson.lesson.xpReward} XP
                </Badge>
              </div>
            </div>
            <Button asChild size="lg">
              <Link href={`/workspace/${nextLesson.lesson.slug}`}>
                Start lesson
                <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
          </CardContent>
        </Card>
      ) : (
        <Card>
          <CardContent className="flex flex-wrap items-center justify-between gap-4 pt-6">
            <div>
              <p className="font-semibold text-foreground">
                {allComplete ? "All caught up" : "No published lessons yet"}
              </p>
              <p className="mt-1 text-sm text-muted-foreground">
                {allComplete
                  ? "You have completed every lesson in the published curriculum. Revisit a course to keep practicing."
                  : "The curriculum is still being prepared. Check back soon."}
              </p>
            </div>
            {firstLesson ? (
              <Button asChild variant="outline">
                <Link href={`/workspace/${firstLesson.lesson.slug}`}>
                  Review first lesson
                </Link>
              </Button>
            ) : null}
          </CardContent>
        </Card>
      )}

      <section className="space-y-4" aria-labelledby="courses-heading">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 id="courses-heading" className="text-xl font-bold text-foreground">
            Your courses
          </h2>
          <Link
            href="/courses"
            className="text-sm font-semibold text-brand underline-offset-4 hover:underline"
          >
            Browse catalog
          </Link>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {courses.map((course) => {
            const lessons = course.modules.flatMap((module) => module.lessons);
            const completed = lessons.filter(
              (lesson) => lesson.lessonProgress[0]?.status === "COMPLETED",
            ).length;
            const percentage = lessons.length
              ? Math.round((completed / lessons.length) * 100)
              : 0;
            const courseNextLesson =
              lessons.find(
                (lesson) => lesson.lessonProgress[0]?.status !== "COMPLETED",
              ) ?? lessons[0];

            return (
              <Card key={course.id}>
                <CardHeader className="gap-3">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <CardTitle>
                      <Link
                        href={`/courses/${course.slug}`}
                        className="underline-offset-4 hover:underline"
                      >
                        {course.title}
                      </Link>
                    </CardTitle>
                    <DifficultyBadge difficulty={course.difficulty} />
                  </div>
                  <p className="text-sm text-muted-foreground">
                    {course.description}
                  </p>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between gap-3 text-sm">
                    <span className="font-semibold text-foreground">
                      {completed} of {lessons.length} lessons
                    </span>
                    <span className="text-muted-foreground">{percentage}%</span>
                  </div>
                  <Progress
                    value={percentage}
                    aria-label={`${course.title} progress`}
                  />
                  <div className="flex flex-wrap items-center gap-2">
                    <Button asChild size="sm" variant="outline">
                      <Link href={`/courses/${course.slug}`}>View course</Link>
                    </Button>
                    {courseNextLesson ? (
                      <Button asChild size="sm">
                        <Link href={`/workspace/${courseNextLesson.slug}`}>
                          {completed === 0
                            ? "Start course"
                            : completed === lessons.length
                              ? "Review course"
                              : "Continue course"}
                        </Link>
                      </Button>
                    ) : null}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {courses.length === 0 ? (
          <EmptyState
            title="No published courses yet"
            description="The curriculum is still being prepared. Check back soon."
          />
        ) : null}
      </section>

      <section className="space-y-3" aria-labelledby="badges-heading">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 id="badges-heading" className="text-xl font-bold text-foreground">
            Achievements
          </h2>
          <Link
            href="/profile#achievements"
            className="text-sm font-semibold text-brand underline-offset-4 hover:underline"
          >
            View all achievements
          </Link>
        </div>
        {stats.achievements.length > 0 ? (
          <ul className="flex flex-wrap gap-2">
            {stats.achievements.slice(0, 6).map((achievement) => (
              <li key={achievement.slug}>
                <Badge variant="secondary" className="gap-1.5 py-1">
                  <span aria-hidden="true">{achievement.icon}</span>
                  {achievement.title}
                </Badge>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-sm text-muted-foreground">
            No badges yet — complete your first lesson to earn one.
          </p>
        )}
      </section>

      <section className="space-y-3" aria-labelledby="recent-heading">
        <h2 id="recent-heading" className="text-xl font-bold text-foreground">
          Recent attempts
        </h2>
        {recentSubmissions.length > 0 ? (
          <ul className="divide-y divide-border overflow-hidden rounded-xl border border-border bg-surface">
            {recentSubmissions.map((submission) => (
              <li
                key={submission.id}
                className="flex flex-wrap items-center justify-between gap-3 p-4"
              >
                <Link
                  href={`/workspace/${submission.lesson.slug}`}
                  className="font-medium text-foreground underline-offset-4 hover:underline"
                >
                  {submission.lesson.title}
                </Link>
                <span className="text-sm text-muted-foreground">
                  {submission.isPassed ? "Passed" : "Needs another attempt"} ·{" "}
                  {submission.createdAt.toLocaleString()}
                </span>
              </li>
            ))}
          </ul>
        ) : (
          <EmptyState
            title="No attempts yet"
            description="Run or submit a lesson and your attempts will appear here."
          />
        )}
      </section>
    </PageContainer>
  );
}
