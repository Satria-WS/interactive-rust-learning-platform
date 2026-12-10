import { notFound } from "next/navigation";
import { headers } from "next/headers";
import Link from "next/link";

import { auth } from "@/lib/auth";
import { getCoursesWithProgress } from "@/features/curriculum/queries/get-courses-with-progress";
import { getUserStats } from "@/features/progress/queries/get-user-stats";
import { getRecentSubmissions } from "@/features/progress/queries/get-recent-submissions";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";

export const instant = false;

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

  return (
    <main className="mx-auto w-full max-w-6xl px-6 py-10">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Learning roadmap</h1>
          <p className="mt-2 text-sm text-zinc-600">
            Continue your Rust journey, one lesson at a time.
          </p>
        </div>
        {nextLesson && (
          <Button asChild>
            <Link href={`/workspace/${nextLesson.lesson.slug}`}>Continue learning</Link>
          </Button>
        )}
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader>
            <CardTitle>Level</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-baseline gap-2">
              <div className="text-2xl font-bold">{stats.levelProgress.level}</div>
              <span className="text-sm text-zinc-600">
                {stats.levelProgress.xpIntoLevel}/{stats.levelProgress.xpForNextLevel} XP
              </span>
            </div>
            <Progress
              value={stats.levelProgress.progressPercentage}
              className="mt-3"
              aria-label="Progress to next level"
            />
            <span className="mt-2 block text-xs text-zinc-500">
              {stats.levelProgress.xpToNextLevel} XP to level {stats.levelProgress.level + 1}
            </span>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>XP</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalXp}</div>
            <span className="text-sm text-zinc-600">
              +{stats.xpEarnedLast30Days} in 30 days
            </span>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Streak</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.currentStreak}</div>
            <span className="text-sm text-zinc-600">days · best {stats.longestStreak}</span>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Lessons</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.completedLessons}</div>
            <span className="text-sm text-zinc-600">completed</span>
          </CardContent>
        </Card>
      </div>

      <section className="mt-6" aria-labelledby="badges-heading">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 id="badges-heading" className="text-lg font-bold">
            Badges
          </h2>
          <Link href="/profile" className="text-sm text-orange-700 underline-offset-4 hover:underline">
            View all achievements
          </Link>
        </div>
        {stats.achievements.length > 0 ? (
          <ul className="mt-3 flex flex-wrap gap-2">
            {stats.achievements.map((achievement) => (
              <li key={achievement.slug}>
                <Badge variant="secondary" className="gap-1.5 py-1">
                  <span>{achievement.icon}</span>
                  <span>{achievement.title}</span>
                </Badge>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-2 text-sm text-zinc-600">
            No badges yet — complete your first lesson to earn one.
          </p>
        )}
      </section>

      <section className="mt-10 space-y-6" aria-labelledby="courses-heading">
        <h2 id="courses-heading" className="text-xl font-bold">Courses</h2>
        {courses.map((course) => (
          <Card key={course.id}>
            <CardHeader className="gap-4 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <CardTitle>{course.title}</CardTitle>
                <p className="mt-2 text-sm text-zinc-600">{course.description}</p>
              </div>
              <Badge>{course.difficulty}</Badge>
            </CardHeader>
            <CardContent className="space-y-5">
              {(() => {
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
                  <>
                    <div className="flex items-center justify-between gap-4 text-sm">
                      <p className="font-semibold">
                        {completed} of {lessons.length} lessons complete
                      </p>
                      <span className="text-zinc-600">{percentage}%</span>
                    </div>
                    <Progress value={percentage} aria-label={`${course.title} progress`} />
                    <div className="space-y-4">
                      {course.modules.map((module) => (
                        <section key={module.id} aria-label={module.title}>
                          <h3 className="mb-2 text-sm font-semibold">{module.title}</h3>
                          <ul className="grid gap-2 sm:grid-cols-2">
                            {module.lessons.map((lesson) => {
                              const status =
                                lesson.lessonProgress[0]?.status ?? "NOT_STARTED";
                              const statusLabel =
                                status === "COMPLETED"
                                  ? "Completed"
                                  : status === "IN_PROGRESS"
                                    ? "In progress"
                                    : "Not started";
                              return (
                                <li key={lesson.id}>
                                  <Link
                                    href={`/workspace/${lesson.slug}`}
                                    className="flex items-center justify-between gap-3 rounded-lg border border-zinc-200 p-3 text-sm hover:bg-zinc-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-950"
                                  >
                                    <span>{lesson.title}</span>
                                    <span className="shrink-0 text-xs text-zinc-600">
                                      {statusLabel}
                                    </span>
                                  </Link>
                                </li>
                              );
                            })}
                          </ul>
                        </section>
                      ))}
                    </div>
                    {courseNextLesson && (
                      <Button asChild variant="outline" size="sm">
                        <Link href={`/workspace/${courseNextLesson.slug}`}>
                          {completed === lessons.length ? "Review course" : "Open course"}
                        </Link>
                      </Button>
                    )}
                  </>
                );
              })()}
            </CardContent>
          </Card>
        ))}
        {courses.length === 0 && (
          <p className="text-sm text-zinc-600">No published courses are available yet.</p>
        )}
      </section>

      <section className="mt-10" aria-labelledby="recent-submissions-heading">
        <h2 id="recent-submissions-heading" className="mb-4 text-xl font-bold">
          Recent attempts
        </h2>
        {recentSubmissions.length > 0 ? (
          <ul className="divide-y divide-zinc-200 rounded-xl border border-zinc-200 bg-white">
            {recentSubmissions.map((submission) => (
              <li key={submission.id} className="flex flex-wrap items-center justify-between gap-3 p-4">
                <Link
                  href={`/workspace/${submission.lesson.slug}`}
                  className="font-medium underline-offset-4 hover:underline"
                >
                  {submission.lesson.title}
                </Link>
                <span className="text-sm text-zinc-600">
                  {submission.isPassed ? "Passed" : "Needs another attempt"} ·{" "}
                  {submission.createdAt.toLocaleString()}
                </span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-sm text-zinc-600">Your lesson attempts will appear here.</p>
        )}
      </section>
    </main>
  );
}