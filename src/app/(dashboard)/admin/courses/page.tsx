import { auth } from "@/lib/auth";
import { getAdminCurriculum } from "@/features/admin-studio/queries/get-admin-curriculum";
import { hintsJsonSchema } from "@/features/admin-studio/schemas/admin-curriculum-schema";
import LessonEditorForm from "@/features/admin-studio/components/lesson-editor-form";
import TestHarnessPreview from "@/features/admin-studio/components/test-harness-preview";

export default async function AdminCoursesPage() {
  const session = await auth.api.getSession();
  if (!session) throw new Error("Unauthorized");

  if (session.user.role !== "ADMIN") {
    throw new Error("Admin access required");
  }

  const curriculum = await getAdminCurriculum();

  return (
    <main className="mx-auto max-w-4xl px-6 py-10">
      <h1 className="text-2xl font-bold">Admin studio</h1>
      <p className="mt-2 text-sm text-zinc-600">
        Create and manage courses, modules, and lessons.
      </p>

      <div className="mt-8 space-y-6">
        {curriculum.map((course) => (
          <section key={course.id}>
            <h2 className="text-lg font-semibold">{course.title}</h2>
            <p className="mt-1 text-sm text-zinc-600">{course.description}</p>

            <div className="mt-4 space-y-6">
              {course.modules.map((module) => (
                <div key={module.id} className="rounded-xl border border-zinc-200 bg-white p-4">
                  <h3 className="text-sm font-semibold">{module.title}</h3>

                  <div className="mt-3 space-y-4">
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
                            orderIndex: lesson.orderIndex,
                          }}
                        />
                        <TestHarnessPreview code={lesson.testHarnessCode} />
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>
    </main>
  );
}