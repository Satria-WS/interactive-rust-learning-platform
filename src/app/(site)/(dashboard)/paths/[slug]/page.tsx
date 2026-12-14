import Link from "next/link";
import { headers } from "next/headers";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { DifficultyBadge } from "@/components/ui/difficulty-badge";
import { EmptyState } from "@/components/ui/empty-state";
import { PageContainer } from "@/components/ui/page-container";
import { PageHeader } from "@/components/ui/page-header";
import { Progress } from "@/components/ui/progress";
import { auth } from "@/lib/auth";
import { PathCourseCard } from "@/features/learning-path/components/path-course-card";
import { getLearningPathBySlug } from "@/features/learning-path/queries/get-learning-path-by-slug";

export const instant = false;

export const metadata = {
  title: "Learning path",
};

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
    <PageContainer className="space-y-8 py-10">
      <PageHeader
        breadcrumbs={[
          { label: "Paths", href: "/paths" },
          { label: path.title },
        ]}
        title={path.title}
        description={path.description}
        actions={
          <>
            <Button asChild variant="outline">
              <Link href="/paths">
                <ArrowLeft aria-hidden="true" />
                All paths
              </Link>
            </Button>
            {path.nextLesson ? (
              <Button asChild>
                <Link href={`/workspace/${path.nextLesson.lessonSlug}`}>
                  Continue path
                  <ArrowRight aria-hidden="true" />
                </Link>
              </Button>
            ) : null}
          </>
        }
      />

      <div className="flex flex-wrap items-center gap-2">
        <DifficultyBadge difficulty={path.difficulty} />
        <Badge variant="outline">{path.courseCount} courses</Badge>
        <Badge variant="outline">{path.lessonCount} lessons</Badge>
        <Badge variant="outline">{path.totalMinutes} min</Badge>
      </div>

      <section aria-label="Path progress">
        <Card>
          <CardContent className="space-y-5 pt-6">
            <div className="grid gap-4 sm:grid-cols-3">
              <div>
                <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                  Path progress
                </p>
                <p className="mt-1 text-2xl font-bold text-foreground">
                  {path.percentage}%
                </p>
              </div>
              <div>
                <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                  Lessons
                </p>
                <p className="mt-1 text-2xl font-bold text-foreground">
                  {path.completedLessons} / {path.lessonCount}
                </p>
              </div>
              <div>
                <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                  Courses
                </p>
                <p className="mt-1 text-2xl font-bold text-foreground">
                  {path.completedCourses} / {path.courseCount}
                </p>
              </div>
            </div>
            <Progress
              value={path.percentage}
              aria-label={`${path.title} total progress`}
            />
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="text-sm text-muted-foreground">
                {path.totalMinutes} min estimated ·{" "}
                {path.nextLesson
                  ? `Next: ${path.nextLesson.lessonTitle}`
                  : path.isComplete
                    ? "Every lesson complete"
                    : "No lessons available yet"}
              </span>
              {path.isComplete ? (
                <Badge variant="success">Path complete</Badge>
              ) : null}
            </div>
          </CardContent>
        </Card>
      </section>

      <section className="space-y-4" aria-labelledby="path-courses">
        <h2 id="path-courses" className="text-xl font-bold text-foreground">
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
          <EmptyState
            title="This path has no published courses"
            description="Check back soon, or browse the course catalog."
            action={
              <Button asChild variant="outline">
                <Link href="/courses">Browse courses</Link>
              </Button>
            }
          />
        )}
      </section>
    </PageContainer>
  );
}
