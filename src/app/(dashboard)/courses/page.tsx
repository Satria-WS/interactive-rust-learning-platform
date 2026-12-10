import Link from "next/link";
import { headers } from "next/headers";
import { notFound } from "next/navigation";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { auth } from "@/lib/auth";
import { getCatalog } from "@/features/curriculum/queries/get-catalog";

export const instant = false;

const difficulties = ["BEGINNER", "INTERMEDIATE", "ADVANCED"] as const;
type Difficulty = (typeof difficulties)[number];

function readParam(value: string | string[] | undefined): string {
  return typeof value === "string" ? value : "";
}

function readDifficulty(value: string | string[] | undefined): Difficulty | "" {
  return difficulties.includes(value as Difficulty)
    ? (value as Difficulty)
    : "";
}

export default async function CoursesPage({
  searchParams,
}: {
  searchParams: Promise<{
    q?: string | string[];
    difficulty?: string | string[];
  }>;
}) {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) notFound();

  const params = await searchParams;
  const query = readParam(params.q);
  const difficulty = readDifficulty(params.difficulty);
  const courses = await getCatalog(session.user.id, {
    query,
    difficulty: difficulty || undefined,
  });

  return (
    <main className="mx-auto w-full max-w-6xl space-y-8 px-6 py-10">
      <header>
        <h1 className="text-2xl font-bold">Course catalog</h1>
        <p className="mt-2 text-sm text-zinc-600">
          Search published Rust courses and filter by difficulty.
        </p>
      </header>

      <form
        method="get"
        className="flex flex-wrap items-end gap-3 rounded-xl border border-zinc-200 bg-white p-4"
      >
        <div className="min-w-56 flex-1">
          <label
            htmlFor="course-search"
            className="mb-1 block text-sm font-medium"
          >
            Search
          </label>
          <input
            id="course-search"
            name="q"
            defaultValue={query}
            placeholder="Course or lesson title"
            className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm"
          />
        </div>
        <div>
          <label
            htmlFor="course-difficulty"
            className="mb-1 block text-sm font-medium"
          >
            Difficulty
          </label>
          <select
            id="course-difficulty"
            name="difficulty"
            defaultValue={difficulty}
            className="h-10 rounded-lg border border-zinc-300 bg-white px-3 text-sm"
          >
            <option value="">All levels</option>
            <option value="BEGINNER">Beginner</option>
            <option value="INTERMEDIATE">Intermediate</option>
            <option value="ADVANCED">Advanced</option>
          </select>
        </div>
        <Button type="submit">Search</Button>
        {(query || difficulty) && (
          <Button asChild variant="outline">
            <Link href="/courses">Clear</Link>
          </Button>
        )}
      </form>

      <section className="space-y-4" aria-label="Courses">
        {courses.map((course) => (
          <Card key={course.id}>
            <CardHeader className="gap-4 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <CardTitle>{course.title}</CardTitle>
                <p className="mt-2 text-sm text-zinc-600">
                  {course.description}
                </p>
                <p className="mt-2 text-xs text-zinc-600">
                  {course.lessonCount} lessons · {course.totalMinutes} min ·{" "}
                  {course.completedLessons}/{course.lessonCount} complete
                </p>
              </div>
              <Badge>{course.difficulty}</Badge>
            </CardHeader>
            <CardContent className="space-y-4">
              <Progress value={course.percentage} />
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="text-sm text-zinc-600">
                  {course.percentage}% complete
                </span>
                {course.nextLesson && (
                  <Button asChild size="sm">
                    <Link
                      href={`/workspace/${course.nextLesson.slug}`}
                    >
                      {course.percentage === 100
                        ? "Review course"
                        : "Continue learning"}
                    </Link>
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
        {courses.length === 0 && (
          <p className="rounded-xl border border-dashed border-zinc-300 p-6 text-sm text-zinc-600">
            No courses match your search.
          </p>
        )}
      </section>
    </main>
  );
}
