import { notFound } from "next/navigation";
import { headers } from "next/headers";

import { auth } from "@/lib/auth";
import { getCoursesWithProgress } from "@/features/curriculum/queries/get-courses-with-progress";
import { getUserStats } from "@/features/progress/queries/get-user-stats";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export default async function LearnPage() {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) notFound();

  const stats = await getUserStats(session.user.id);
  const courses = await getCoursesWithProgress(session.user.id);

  return (
    <main className="mx-auto max-w-4xl px-6 py-10">
      <h1 className="text-2xl font-bold">Learning roadmap</h1>
      <p className="mt-2 text-sm text-zinc-600">
        Continue your Rust journey.
      </p>

      <div className="mt-8 flex items-center gap-4">
        <Card className="w-40">
          <CardHeader>
            <CardTitle>XP</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalXp}</div>
          </CardContent>
        </Card>
        <Card className="w-40">
          <CardHeader>
            <CardTitle>Streak</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.currentStreak}</div>
            <span className="text-sm text-zinc-600">days</span>
          </CardContent>
        </Card>
        <Card className="w-40">
          <CardHeader>
            <CardTitle>Lessons</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.completedLessons}</div>
            <span className="text-sm text-zinc-600">completed</span>
          </CardContent>
        </Card>
      </div>

      <div className="mt-8 space-y-6">
        {courses.map((course) => (
          <Card key={course.id}>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>{course.title}</CardTitle>
                <Badge>{course.difficulty}</Badge>
              </div>
              <p className="text-sm text-zinc-600">{course.description}</p>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold">
                    {course.modules.length} modules ·{" "}
                    {course.modules.flatMap((m) => m.lessons.length).length} lessons
                  </p>
                </div>
                <Button
                  asChild
                  variant="default"
                  size="sm"
                  className="rounded-lg"
                >
                  <a href={`/workspace/${course.modules[0]?.lessons[0]?.slug}`}>
                    Continue
                  </a>
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </main>
  );
}