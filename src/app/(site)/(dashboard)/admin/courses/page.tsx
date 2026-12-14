import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { DifficultyBadge } from "@/components/ui/difficulty-badge";
import { EmptyState } from "@/components/ui/empty-state";
import { LessonTypeBadge } from "@/components/ui/lesson-type-badge";
import { PageHeader } from "@/components/ui/page-header";
import { getAdminCurriculum } from "@/features/admin-studio/queries/get-admin-curriculum";
import { AdminDeleteControl } from "@/features/admin-studio/components/admin-delete-control";
import { AdminDisclosure } from "@/features/admin-studio/components/admin-disclosure";
import AddLessonForm from "@/features/admin-studio/components/add-lesson-form";
import CreateCourseForm from "@/features/admin-studio/components/create-course-form";
import CreateModuleForm from "@/features/admin-studio/components/create-module-form";
import CourseEditorForm from "@/features/admin-studio/components/course-editor-form";
import LessonEditorForm from "@/features/admin-studio/components/lesson-editor-form";
import ModuleEditorForm from "@/features/admin-studio/components/module-editor-form";
import QuizEditorForm from "@/features/admin-studio/components/quiz-editor-form";
import TestHarnessPreview from "@/features/admin-studio/components/test-harness-preview";
import { hintsJsonSchema } from "@/features/admin-studio/schemas/admin-curriculum-schema";

export const instant = false;

export const metadata = {
  title: "Admin studio",
};

export default async function AdminCoursesPage() {
  const curriculum = await getAdminCurriculum();
  const nextCourseOrder =
    Math.max(0, ...curriculum.map((course) => course.orderIndex)) + 1;

  return (
    <div className="mx-auto w-full max-w-6xl space-y-8 px-4 py-8 sm:px-6">
      <PageHeader
        title="Admin studio"
        description="Create courses and modules, then author lessons and their private test harnesses. New courses start as drafts."
        actions={
          <Button asChild variant="outline">
            <Link href="/courses">View learner catalog</Link>
          </Button>
        }
      />

      <CreateCourseForm orderIndex={nextCourseOrder} />

      {curriculum.length > 0 ? (
        <nav aria-label="Jump to course" className="flex flex-wrap gap-2">
          {curriculum.map((course) => (
            <a
              key={course.id}
              href={`#course-${course.id}`}
              className="rounded-full border border-border bg-surface px-3 py-1 text-xs font-medium text-muted-foreground hover:border-brand hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              {course.title}
            </a>
          ))}
        </nav>
      ) : null}

      <section className="space-y-6" aria-label="Course curriculum">
        {curriculum.map((course) => (
          <article
            key={course.id}
            id={`course-${course.id}`}
            className="scroll-mt-24 space-y-5 rounded-xl border border-border bg-surface p-5"
          >
            <header className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h2 className="text-xl font-bold">{course.title}</h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  {course.description}
                </p>
                <p className="mt-2 text-xs text-muted-foreground">
                  /{course.slug} · {course.modules.length}{" "}
                  {course.modules.length === 1 ? "module" : "modules"} ·{" "}
                  {course.modules.reduce(
                    (total, module) => total + module.lessons.length,
                    0,
                  )}{" "}
                  {course.modules.reduce(
                    (total, module) => total + module.lessons.length,
                    0,
                  ) === 1
                    ? "lesson"
                    : "lessons"}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <DifficultyBadge difficulty={course.difficulty} />
                <Badge variant={course.isPublished ? "success" : "secondary"}>
                  {course.isPublished ? "Published" : "Draft"}
                </Badge>
                <AdminDeleteControl
                  kind="course"
                  id={course.id}
                  name={course.title}
                />
              </div>
            </header>

            <AdminDisclosure
              title="Course details"
              meta="Slug, title, description, difficulty, order, and visibility"
              badge={<Badge variant="outline">Edit</Badge>}
            >
              <CourseEditorForm
                course={{
                  id: course.id,
                  slug: course.slug,
                  title: course.title,
                  description: course.description,
                  difficulty: course.difficulty,
                  orderIndex: course.orderIndex,
                  isPublished: course.isPublished,
                }}
              />
            </AdminDisclosure>

            {course.isPublished &&
            (course.modules.length === 0 ||
              course.modules.every((module) => module.lessons.length === 0)) ? (
              <p className="rounded-lg bg-warning-soft px-3 py-2 text-sm text-warning">
                This course is published but has no lessons yet. Add at least one
                lesson before sharing it with learners.
              </p>
            ) : null}

            <div className="space-y-4">
              {course.modules.map((module) => {
                const nextLessonOrder =
                  Math.max(0, ...module.lessons.map((lesson) => lesson.orderIndex)) +
                  1;

                return (
                  <AdminDisclosure
                    key={module.id}
                    id={`module-${module.id}`}
                    title={module.title}
                    meta={`${module.lessons.length} lesson${
                      module.lessons.length === 1 ? "" : "s"
                    } · module order ${module.orderIndex}`}
                    badge={<Badge variant="secondary">Module</Badge>}
                  >
                    <ModuleEditorForm module={module} />
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="text-xs text-muted-foreground">
                        Deleting this module also deletes its lessons and learner
                        progress.
                      </p>
                      <AdminDeleteControl
                        kind="module"
                        id={module.id}
                        name={module.title}
                      />
                    </div>

                    <div className="space-y-3">
                      {module.lessons.map((lesson) => (
                        <AdminDisclosure
                          key={lesson.id}
                          id={`lesson-${lesson.id}`}
                          title={lesson.title || "Untitled lesson"}
                          meta={`/${lesson.slug || "no-slug"} · ${lesson.xpReward} XP · ${lesson.estimatedMinutes} min`}
                          badge={<LessonTypeBadge type={lesson.lessonType} />}
                        >
                          <LessonEditorForm
                            lesson={{
                              id: lesson.id,
                              moduleId: module.id,
                              slug: lesson.slug,
                              title: lesson.title,
                              lessonType: lesson.lessonType,
                              contentMarkdown: lesson.contentMarkdown,
                              starterCode: lesson.starterCode,
                              solutionCode: lesson.solutionCode,
                              testHarnessCode: lesson.testHarnessCode,
                              hintsJson: hintsJsonSchema.parse(lesson.hintsJson),
                              xpReward: lesson.xpReward,
                              estimatedMinutes: lesson.estimatedMinutes,
                              quizPassingScore: lesson.quizPassingScore,
                              orderIndex: lesson.orderIndex,
                            }}
                          />
                          <div className="flex flex-wrap items-center gap-2">
                            {lesson.lessonType === "CODING" ? (
                              <TestHarnessPreview
                                lessonId={lesson.id}
                                code={lesson.testHarnessCode}
                              />
                            ) : null}
                            {lesson.slug ? (
                              <Button asChild size="sm" variant="ghost">
                                <Link href={`/workspace/${lesson.slug}?preview=1`}>
                                  Preview as learner
                                </Link>
                              </Button>
                            ) : null}
                          </div>
                          {lesson.lessonType === "QUIZ" ? (
                            <QuizEditorForm
                              lessonId={lesson.id}
                              questions={lesson.quizQuestions}
                            />
                          ) : null}
                        </AdminDisclosure>
                      ))}
                      {module.lessons.length === 0 ? (
                        <p className="rounded-lg border border-dashed border-border p-3 text-sm text-muted-foreground">
                          No lessons in this module yet.
                        </p>
                      ) : null}
                    </div>

                    <AddLessonForm
                      moduleId={module.id}
                      orderIndex={nextLessonOrder}
                    />
                  </AdminDisclosure>
                );
              })}
            </div>

            <CreateModuleForm
              courseId={course.id}
              orderIndex={
                Math.max(0, ...course.modules.map((module) => module.orderIndex)) +
                1
              }
            />
          </article>
        ))}
        {curriculum.length === 0 ? (
          <EmptyState
            title="No courses yet"
            description="Create a course above to start building the curriculum."
          />
        ) : null}
      </section>
    </div>
  );
}
