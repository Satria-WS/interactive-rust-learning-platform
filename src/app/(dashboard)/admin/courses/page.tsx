import { Badge } from "@/components/ui/badge";
import { getAdminCurriculum } from "@/features/admin-studio/queries/get-admin-curriculum";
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

export default async function AdminCoursesPage() {
  const curriculum = await getAdminCurriculum();
  const nextCourseOrder =
    Math.max(0, ...curriculum.map((course) => course.orderIndex)) + 1;

  return (
    <main className="mx-auto w-full max-w-6xl space-y-8 px-6 py-10">
      <header>
        <h1 className="text-2xl font-bold">Admin studio</h1>
        <p className="mt-2 text-sm text-zinc-600">
          Create courses and modules, then author lessons and their private test
          harnesses.
        </p>
      </header>

      <CreateCourseForm orderIndex={nextCourseOrder} />

      <section className="space-y-6" aria-label="Course curriculum">
        {curriculum.map((course) => (
          <article
            key={course.id}
            className="space-y-5 rounded-2xl border border-zinc-200 bg-white p-5"
          >
            <header className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h2 className="text-xl font-bold">{course.title}</h2>
                <p className="mt-1 text-sm text-zinc-600">{course.description}</p>
                <p className="mt-2 text-xs text-zinc-600">/{course.slug}</p>
              </div>
              <div className="flex items-center gap-2">
                <Badge>{course.difficulty}</Badge>
                <Badge variant={course.isPublished ? "default" : "secondary"}>
                  {course.isPublished ? "Published" : "Draft"}
                </Badge>
              </div>
            </header>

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

            <div className="space-y-5">
              {course.modules.map((module) => {
                const nextLessonOrder =
                  Math.max(0, ...module.lessons.map((lesson) => lesson.orderIndex)) +
                  1;

                return (
                  <section
                    key={module.id}
                    className="space-y-4 rounded-xl border border-zinc-200 p-4"
                  >
                    <ModuleEditorForm module={module} />

                    <div className="space-y-4">
                      {module.lessons.map((lesson) => (
                        <div key={lesson.id} className="space-y-3">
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
                          <TestHarnessPreview code={lesson.testHarnessCode} />
                          {lesson.lessonType === "QUIZ" && (
                            <QuizEditorForm
                              lessonId={lesson.id}
                              questions={lesson.quizQuestions}
                            />
                          )}
                        </div>
                      ))}
                    </div>

                    <AddLessonForm
                      moduleId={module.id}
                      orderIndex={nextLessonOrder}
                    />
                  </section>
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
        {curriculum.length === 0 && (
          <p className="rounded-xl border border-dashed border-zinc-300 p-6 text-sm text-zinc-600">
            No courses yet. Create a course above to start building the curriculum.
          </p>
        )}
      </section>
    </main>
  );
}
