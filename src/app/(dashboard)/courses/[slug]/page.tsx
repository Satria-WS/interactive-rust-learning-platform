import Link from "next/link";
import { headers } from "next/headers";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CheckCircle2, Circle } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DifficultyBadge } from "@/components/ui/difficulty-badge";
import { EmptyState } from "@/components/ui/empty-state";
import { LessonTypeBadge } from "@/components/ui/lesson-type-badge";
import { PageContainer } from "@/components/ui/page-container";
import { PageHeader } from "@/components/ui/page-header";
import { Progress } from "@/components/ui/progress";
import { Select } from "@/components/ui/select";
import { auth } from "@/lib/auth";
import { getCourseBySlug } from "@/features/curriculum/queries/get-course-by-slug";
import { filterChallenges } from "@/features/curriculum/queries/filter-challenges";

export const instant = false;

export const metadata = {
  title: "Course",
};

export default async function CourseDetailPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{
    difficulty?: string | string[];
    status?: string | string[];
  }>;
}) {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) notFound();

  const { slug } = await params;
  const filters = await searchParams;
  const difficultyFilter =
    typeof filters.difficulty === "string" ? filters.difficulty : "";
  const statusFilter =
    typeof filters.status === "string" ? filters.status : "";
  const course = await getCourseBySlug(session.user.id, slug);
  if (!course) notFound();

  const lessons = course.modules.flatMap((module) =>
    module.lessons.map((lesson) => ({ module, lesson })),
  );
  const completed = lessons.filter(
    ({ lesson }) => lesson.lessonProgress[0]?.status === "COMPLETED",
  ).length;
  const percentage = lessons.length
    ? Math.round((completed / lessons.length) * 100)
    : 0;
  const nextLesson =
    lessons.find(
      ({ lesson }) => lesson.lessonProgress[0]?.status !== "COMPLETED",
    ) ?? lessons[0];
  const totalMinutes = lessons.reduce(
    (total, entry) => total + entry.lesson.estimatedMinutes,
    0,
  );
  const challengeIndexBySlug = new Map(
    lessons.map(({ lesson }, index) => [lesson.slug, index + 1]),
  );
  const filteredModules = course.modules
    .map((module) => ({
      ...module,
      lessons: filterChallenges(
        module.lessons,
        difficultyFilter,
        statusFilter,
      ),
    }))
    .filter((module) => module.lessons.length > 0);

  return (
    <PageContainer className="space-y-8 py-10">
      <PageHeader
        breadcrumbs={[
          { label: "Courses", href: "/courses" },
          { label: course.title },
        ]}
        title={course.title}
        description={course.description}
        actions={
          <>
            <Button asChild variant="outline">
              <Link href="/courses">
                <ArrowLeft aria-hidden="true" />
                All courses
              </Link>
            </Button>
            {nextLesson ? (
              <Button asChild>
                <Link href={`/workspace/${nextLesson.lesson.slug}`}>
                  {completed === 0 ? "Start course" : "Continue course"}
                  <ArrowRight aria-hidden="true" />
                </Link>
              </Button>
            ) : null}
          </>
        }
      />

      <div className="flex flex-wrap items-center gap-3">
        <DifficultyBadge difficulty={course.difficulty} />
        <Badge variant="outline">{lessons.length} lessons</Badge>
        <Badge variant="outline">{totalMinutes} min</Badge>
        <Badge variant="secondary">{course.modules.length} modules</Badge>
      </div>

      <Card>
        <CardContent className="space-y-3 pt-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm font-semibold text-foreground">
              {completed} of {lessons.length} lessons complete
            </p>
            <span className="text-sm text-muted-foreground">{percentage}%</span>
          </div>
          <Progress value={percentage} aria-label={`${course.title} progress`} />
          {nextLesson ? (
            <p className="text-sm text-muted-foreground">
              Next: <span className="font-medium text-foreground">{nextLesson.lesson.title}</span>
            </p>
          ) : (
            <p className="text-sm font-medium text-success">Course complete</p>
          )}
        </CardContent>
      </Card>

      <form
        method="get"
        className="flex flex-wrap items-end gap-3 rounded-xl border border-border bg-surface p-4"
      >
        <div>
          <label htmlFor="challenge-difficulty" className="mb-1.5 block text-sm font-medium">
            Challenge difficulty
          </label>
          <Select
            id="challenge-difficulty"
            name="difficulty"
            defaultValue={difficultyFilter}
            className="w-48"
          >
            <option value="">All levels</option>
            <option value="BEGINNER">Easy</option>
            <option value="INTERMEDIATE">Medium</option>
            <option value="ADVANCED">Hard</option>
          </Select>
        </div>
        <div>
          <label htmlFor="challenge-status" className="mb-1.5 block text-sm font-medium">
            Challenge status
          </label>
          <Select
            id="challenge-status"
            name="status"
            defaultValue={statusFilter}
            className="w-48"
          >
            <option value="">All statuses</option>
            <option value="NOT_STARTED">Not started</option>
            <option value="IN_PROGRESS">In progress</option>
            <option value="COMPLETED">Completed</option>
          </Select>
        </div>
        <Button type="submit">Apply filters</Button>
        {difficultyFilter || statusFilter ? (
          <Button asChild variant="outline">
            <Link href={`/courses/${course.slug}`}>Clear</Link>
          </Button>
        ) : null}
      </form>

      <section className="space-y-4" aria-labelledby="course-modules">
        <h2 id="course-modules" className="text-xl font-bold text-foreground">
          Course outline
        </h2>
        {course.modules.length === 0 ? (
          <EmptyState
            title="No modules yet"
            description="This course is still being prepared."
          />
        ) : filteredModules.length === 0 ? (
          <EmptyState
            title="No challenges match these filters"
            description="Clear the filters or choose a different difficulty or status."
          />
        ) : (
          filteredModules.map((module) => (
            <Card key={module.id}>
              <CardHeader>
                <CardTitle className="text-base">{module.title}</CardTitle>
                {module.description ? (
                  <p className="text-sm text-muted-foreground">
                    {module.description}
                  </p>
                ) : null}
              </CardHeader>
              <CardContent>
                {module.lessons.length === 0 ? (
                  <p className="text-sm text-muted-foreground">No lessons yet.</p>
                ) : (
                  <ul className="divide-y divide-border overflow-hidden rounded-lg border border-border">
                    {module.lessons.map((lesson) => {
                      const lessonCompleted =
                        lesson.lessonProgress[0]?.status === "COMPLETED";
                      return (
                        <li key={lesson.id}>
                          <Link
                            href={`/workspace/${lesson.slug}`}
                            className="flex flex-wrap items-center justify-between gap-3 p-3 text-sm transition-colors hover:bg-surface-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                          >
                            <span className="flex min-w-0 items-center gap-2">
                              {lessonCompleted ? (
                                <CheckCircle2
                                  className="size-4 shrink-0 text-success"
                                  aria-label="Completed"
                                />
                              ) : (
                                <Circle
                                  className="size-4 shrink-0 text-muted-foreground"
                                  aria-hidden="true"
                                />
                              )}
                              <span className="w-7 shrink-0 text-xs tabular-nums text-muted-foreground">
                                {String(challengeIndexBySlug.get(lesson.slug) ?? 0).padStart(2, "0")}
                              </span>
                              <span className="truncate font-medium text-foreground">
                                {lesson.title}
                              </span>
                            </span>
                            <span className="flex shrink-0 items-center gap-2">
                              <LessonTypeBadge type={lesson.lessonType} />
                              <DifficultyBadge
                                difficulty={lesson.challengeDifficulty}
                              />
                              <span className="text-xs text-muted-foreground">
                                {lesson.estimatedMinutes} min · {lesson.xpReward} XP
                              </span>
                            </span>
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </CardContent>
            </Card>
          ))
        )}
      </section>
    </PageContainer>
  );
}
