import Link from "next/link";
import { headers } from "next/headers";
import { notFound } from "next/navigation";
import { Search } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DifficultyBadge } from "@/components/ui/difficulty-badge";
import { EmptyState } from "@/components/ui/empty-state";
import { Input } from "@/components/ui/input";
import { PageContainer } from "@/components/ui/page-container";
import { PageHeader } from "@/components/ui/page-header";
import { Progress } from "@/components/ui/progress";
import { Select } from "@/components/ui/select";
import { auth } from "@/lib/auth";
import { getCatalog } from "@/features/curriculum/queries/get-catalog";

export const instant = false;

export const metadata = {
  title: "Courses",
};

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
    <PageContainer size="wide" className="space-y-8 py-10">
      <PageHeader
        title="Course catalog"
        description="Search published Rust courses and filter by difficulty. Open a course to see its full lesson outline."
        actions={
          <Button asChild variant="outline">
            <Link href="/paths">Browse learning paths</Link>
          </Button>
        }
      />

      <form
        method="get"
        className="flex flex-wrap items-end gap-3 rounded-xl border border-border bg-surface p-4"
      >
        <div className="min-w-56 flex-1">
          <label htmlFor="course-search" className="mb-1.5 block text-sm font-medium">
            Search
          </label>
          <div className="relative">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
              aria-hidden="true"
            />
            <Input
              id="course-search"
              name="q"
              defaultValue={query}
              placeholder="Course or lesson title"
              className="pl-9"
            />
          </div>
        </div>
        <div>
          <label
            htmlFor="course-difficulty"
            className="mb-1.5 block text-sm font-medium"
          >
            Difficulty
          </label>
          <Select
            id="course-difficulty"
            name="difficulty"
            defaultValue={difficulty}
            className="w-48"
          >
            <option value="">All levels</option>
            <option value="BEGINNER">Beginner</option>
            <option value="INTERMEDIATE">Intermediate</option>
            <option value="ADVANCED">Advanced</option>
          </Select>
        </div>
        <Button type="submit">Search</Button>
        {query || difficulty ? (
          <Button asChild variant="outline">
            <Link href="/courses">Clear</Link>
          </Button>
        ) : null}
      </form>

      <section className="grid gap-4 lg:grid-cols-2" aria-label="Courses">
        {courses.map((course) => (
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
              <p className="text-sm text-muted-foreground">{course.description}</p>
              <p className="text-xs text-muted-foreground">
                {course.lessonCount} lessons · {course.totalMinutes} min ·{" "}
                {course.completedLessons}/{course.lessonCount} complete
              </p>
            </CardHeader>
            <CardContent className="space-y-4">
              <Progress
                value={course.percentage}
                aria-label={`${course.title} progress`}
              />
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="text-sm text-muted-foreground">
                  {course.percentage}% complete
                </span>
                <div className="flex flex-wrap items-center gap-2">
                  <Button asChild size="sm" variant="outline">
                    <Link href={`/courses/${course.slug}`}>View course</Link>
                  </Button>
                  {course.nextLesson ? (
                    <Button asChild size="sm">
                      <Link href={`/workspace/${course.nextLesson.slug}`}>
                        {course.percentage === 100
                          ? "Review course"
                          : "Continue learning"}
                      </Link>
                    </Button>
                  ) : null}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </section>

      {courses.length === 0 ? (
        <EmptyState
          title="No courses match your search"
          description={
            query || difficulty
              ? "Try a different keyword or clear the difficulty filter."
              : "No published courses are available yet."
          }
          action={
            query || difficulty ? (
              <Button asChild variant="outline">
                <Link href="/courses">Clear filters</Link>
              </Button>
            ) : undefined
          }
        />
      ) : null}
    </PageContainer>
  );
}
