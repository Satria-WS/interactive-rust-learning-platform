import Link from "next/link";
import { headers } from "next/headers";
import { notFound } from "next/navigation";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { auth } from "@/lib/auth";
import { PathCourseCard } from "@/features/learning-path/components/path-course-card";
import { getLearningPathBySlug } from "@/features/learning-path/queries/get-learning-path-by-slug";

export const instant = false;

export default async function LearningPathPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) notFound();

  const { slug } = await params;
  const path = await getLearningPathBySlug(session.user.id, slug);
  if (!path) notFound();

  return (
    <main className="mx-auto w-full max-w-5xl space-y-8 px-6 py-10">
      <header className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <Link
            href="/paths"
            className="text-sm font-medium text-orange-700 underline-offset-4 hover:underline"
          >
            ← All learning paths
          </Link>
          <h1 className="mt-2 text-2xl font-bold">{path.title}</h1>
          <p className="mt-2 max-w-2xl text-sm text-zinc-600">
            {path.description}
          </p>
        </div>
        <Badge>{path.difficulty}</Badge>
      </header>

      <section aria-label="Path progress">
        <Card>
          <CardContent className="space-y-5 pt-6">
            <div className="grid gap-4 sm:grid-cols-3">
              <div>
                <p className="text-xs font-medium uppercase tracking-wide text-zinc-500">
                  Path progress
                </p>
                <p className="mt-1 text-2xl font-bold">{path.percentage}%</p>
              </div>
              <div>
                <p className="text-xs font-medium uppercase tracking-wide text-zinc-500">
                  Lessons
                </p>
                <p className="mt-1 text-2xl font-bold">
                  {path.completedLessons} / {path.lessonCount}
                </p>
              </div>
              <div>
                <p className="text-xs font-medium uppercase tracking-wide text-zinc-500">
                  Courses
                </p>
                <p className="mt-1 text-2xl font-bold">
                  {path.completedCourses} / {path.courseCount}
                </p>
              </div>
            </div>
            <Progress
              value={path.percentage}
              aria-label={`${path.title} total progress`}
            />
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="text-sm text-zinc-600">
                {path.totalMinutes} min estimated ·{" "}
                {path.nextLesson
                  ? `Next: ${path.nextLesson.lessonTitle}`
                  : path.isComplete
                    ? "Every lesson complete"
                    : "No lessons available yet"}
              </span>
              {path.nextLesson ? (
                <Button asChild>
                  <Link href={`/workspace/${path.nextLesson.lessonSlug}`}>
                    Continue path
                  </Link>
                </Button>
              ) : path.isComplete ? (
                <Badge variant="success">Path complete</Badge>
              ) : (
                <span className="text-sm text-zinc-600">
                  {path.courseCount === 0
                    ? "No published courses yet"
                    : "No lessons available yet"}
                </span>
              )}
            </div>
          </CardContent>
        </Card>
      </section>

      <section className="space-y-4" aria-labelledby="path-courses">
        <h2 id="path-courses" className="text-xl font-bold">
          Course sequence
        </h2>
        {path.courses.length > 0 ? (
          <ol className="space-y-4">
            {path.courses.map((course) => (
              <li key={course.id}>
                <PathCourseCard course={course} />
              </li>
            ))}
          </ol>
        ) : (
          <p className="rounded-xl border border-dashed border-zinc-300 p-6 text-sm text-zinc-600">
            This path has no published courses yet.
          </p>
        )}
      </section>
    </main>
  );
}
