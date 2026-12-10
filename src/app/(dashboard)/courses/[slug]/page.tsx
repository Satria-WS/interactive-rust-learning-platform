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
import { auth } from "@/lib/auth";
import { getCourseBySlug } from "@/features/curriculum/queries/get-course-by-slug";

export const instant = false;

export const metadata = {
  title: "Course",
};

export default async function CourseDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) notFound();

  const { slug } = await params;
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

      <section className="space-y-4" aria-labelledby="course-modules">
        <h2 id="course-modules" className="text-xl font-bold text-foreground">
          Course outline
        </h2>
        {course.modules.length === 0 ? (
          <EmptyState
            title="No modules yet"
            description="This course is still being prepared."
          />
        ) : (
          course.modules.map((module) => (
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
                              <span className="truncate font-medium text-foreground">
                                {lesson.title}
                              </span>
                            </span>
                            <span className="flex shrink-0 items-center gap-2">
                              <LessonTypeBadge type={lesson.lessonType} />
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
