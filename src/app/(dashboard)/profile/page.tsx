import Link from "next/link";
import { headers } from "next/headers";
import { notFound } from "next/navigation";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { auth } from "@/lib/auth";
import { getCoursesWithProgress } from "@/features/curriculum/queries/get-courses-with-progress";
import { getUserStats } from "@/features/progress/queries/get-user-stats";
import { getRecentSubmissions } from "@/features/progress/queries/get-recent-submissions";

export const instant = false;

export default async function ProfilePage() {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) notFound();

  const [stats, courses, submissions] = await Promise.all([
    getUserStats(session.user.id),
    getCoursesWithProgress(session.user.id),
    getRecentSubmissions(session.user.id, 5),
  ]);

  const completedCourses = courses.filter((course) => {
    const lessons = course.modules.flatMap((module) => module.lessons);
    return (
      lessons.length > 0 &&
      lessons.every(
        (lesson) => lesson.lessonProgress[0]?.status === "COMPLETED",
      )
    );
  });

  return (
    <main className="mx-auto w-full max-w-4xl space-y-8 px-6 py-10">
      <header className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">{session.user.name}</h1>
          <p className="mt-1 text-sm text-zinc-600">{session.user.email}</p>
        </div>
        <Button asChild variant="outline">
          <Link href="/settings">Settings</Link>
        </Button>
      </header>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader>
            <CardTitle>XP</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">{stats.totalXp}</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Streak</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">{stats.currentStreak}</p>
            <span className="text-sm text-zinc-600">days</span>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Lessons</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">{stats.completedLessons}</p>
            <span className="text-sm text-zinc-600">completed</span>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Courses</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">{completedCourses.length}</p>
            <span className="text-sm text-zinc-600">completed</span>
          </CardContent>
        </Card>
      </div>

      <section className="space-y-4" aria-labelledby="profile-courses">
        <h2 id="profile-courses" className="text-xl font-bold">
          Course progress
        </h2>
        {courses.map((course) => {
          const lessons = course.modules.flatMap((module) => module.lessons);
          const completed = lessons.filter(
            (lesson) => lesson.lessonProgress[0]?.status === "COMPLETED",
          ).length;
          const percentage = lessons.length
            ? Math.round((completed / lessons.length) * 100)
            : 0;
          return (
            <Card key={course.id}>
              <CardContent className="space-y-3 pt-6">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="font-semibold">{course.title}</p>
                    <p className="text-sm text-zinc-600">
                      {completed} of {lessons.length} lessons complete
                    </p>
                  </div>
                  <Badge variant={percentage === 100 ? "default" : "secondary"}>
                    {percentage}%
                  </Badge>
                </div>
                <Progress value={percentage} />
              </CardContent>
            </Card>
          );
        })}
        {courses.length === 0 && (
          <p className="text-sm text-zinc-600">No published courses yet.</p>
        )}
      </section>

      <section aria-labelledby="profile-attempts">
        <h2 id="profile-attempts" className="mb-4 text-xl font-bold">
          Recent attempts
        </h2>
        {submissions.length > 0 ? (
          <ul className="divide-y divide-zinc-200 rounded-xl border border-zinc-200 bg-white">
            {submissions.map((submission) => (
              <li
                key={submission.id}
                className="flex flex-wrap items-center justify-between gap-3 p-4"
              >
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
          <p className="text-sm text-zinc-600">
            Your lesson attempts will appear here.
          </p>
        )}
      </section>
    </main>
  );
}
