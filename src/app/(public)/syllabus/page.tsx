import Link from "next/link";
import { BookOpen, Clock } from "lucide-react";

import { DifficultyBadge } from "@/components/ui/difficulty-badge";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { LessonTypeBadge } from "@/components/ui/lesson-type-badge";
import { PageContainer } from "@/components/ui/page-container";
import { PageHeader } from "@/components/ui/page-header";
import { getPublicSyllabus } from "@/features/curriculum/queries/get-public-syllabus";

export const metadata = {
  title: "Syllabus",
  description:
    "Preview the published KaratRust courses, modules, and lessons before you start learning.",
};export default async function SyllabusPage() {
  const courses = await getPublicSyllabus();

  return (
    <PageContainer>
      <PageHeader
        eyebrow="Rust curriculum"
        title="Syllabus preview"
        description="Every published course, module, and lesson in KaratRust. Lessons are graded coding exercises, articles, or quizzes."
        actions={
          <Link
            href="/register"
            className="inline-flex h-10 items-center rounded-lg bg-brand px-4 text-sm font-semibold text-brand-foreground hover:bg-brand-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          >
            Start learning
          </Link>
        }
      />

      <div className="mt-8 space-y-6">
        {courses.map((course) => {
          const lessonCount = course.modules.reduce(
            (total, module) => total + module.lessons.length,
            0,
          );
          const minutes = course.modules.reduce(
            (total, module) =>
              total +
              module.lessons.reduce(
                (sum, lesson) => sum + lesson.estimatedMinutes,
                0,
              ),
            0,
          );

          return (
            <Card key={course.id}>
              <CardHeader className="gap-3">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <CardTitle>{course.title}</CardTitle>
                    <p className="mt-2 text-sm text-muted-foreground">
                      {course.description}
                    </p>
                    <p className="mt-2 flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
                      <span className="inline-flex items-center gap-1">
                        <BookOpen className="size-3.5" aria-hidden="true" />
                        {lessonCount} lessons
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="size-3.5" aria-hidden="true" />
                        {minutes} min
                      </span>
                    </p>
                  </div>
                  <DifficultyBadge difficulty={course.difficulty} />
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                {course.modules.length === 0 ? (
                  <p className="text-sm text-muted-foreground">
                    Modules for this course are being prepared.
                  </p>
                ) : (
                  course.modules.map((module) => (
                    <section key={module.id} aria-label={module.title}>
                      <h3 className="text-sm font-semibold text-foreground">
                        {module.title}
                      </h3>
                      {module.description ? (
                        <p className="mt-1 text-xs text-muted-foreground">
                          {module.description}
                        </p>
                      ) : null}
                      <ul className="mt-2 divide-y divide-border rounded-lg border border-border">
                        {module.lessons.length === 0 ? (
                          <li className="p-3 text-sm text-muted-foreground">
                            No lessons yet.
                          </li>
                        ) : (
                          module.lessons.map((lesson) => (
                            <li
                              key={lesson.id}
                              className="flex flex-wrap items-center justify-between gap-2 p-3 text-sm"
                            >
                              <span className="font-medium text-foreground">
                                {lesson.title}
                              </span>
                              <span className="flex items-center gap-2">
                                <LessonTypeBadge type={lesson.lessonType} />
                                <Badge variant="outline">
                                  {lesson.estimatedMinutes} min
                                </Badge>
                              </span>
                            </li>
                          ))
                        )}
                      </ul>
                    </section>
                  ))
                )}
              </CardContent>
            </Card>
          );
        })}

        {courses.length === 0 ? (
          <EmptyState
            title="No published courses yet"
            description="The curriculum is still being prepared. Check back soon."
          />
        ) : null}
      </div>
    </PageContainer>
  );
}
