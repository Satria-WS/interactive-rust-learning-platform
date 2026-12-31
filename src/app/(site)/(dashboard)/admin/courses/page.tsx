import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";

import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { LessonTypeBadge } from "@/components/ui/lesson-type-badge";
import { PageHeader } from "@/components/ui/page-header";
import { getAdminCurriculum } from "@/features/admin-studio/queries/get-admin-curriculum";
import { AdminDeleteControl } from "@/features/admin-studio/components/admin-delete-control";
import { AdminDisclosure } from "@/features/admin-studio/components/admin-disclosure";
import AddLessonForm from "@/features/admin-studio/components/add-lesson-form";
import { CourseAccordion } from "@/features/admin-studio/components/course-accordion";
import CreateModuleForm from "@/features/admin-studio/components/create-module-form";
import CourseEditorForm from "@/features/admin-studio/components/course-editor-form";
import LessonEditorForm from "@/features/admin-studio/components/lesson-editor-form";
import ModuleEditorForm from "@/features/admin-studio/components/module-editor-form";
import { NewCoursePanel } from "@/features/admin-studio/components/new-course-panel";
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
  const publishedCourses = curriculum.filter((course) => course.isPublished).length;
  const totalModules = curriculum.reduce(
    (total, course) => total + course.modules.length,
    0,
  );
  const totalLessons = curriculum.reduce(
    (total, course) =>
      total +
      course.modules.reduce((moduleTotal, module) => moduleTotal + module.lessons.length, 0),
    0,
  );

  return (
    <Box
      sx={{
        mx: "auto",
        width: "100%",
        maxWidth: "72rem",
        display: "flex",
        flexDirection: "column",
        gap: 4,
        px: { xs: 2, sm: 3 },
        py: 4,
      }}
    >
      <PageHeader
        title="Admin studio"
        description="Create courses and modules, then author lessons and their private test harnesses. New courses start as drafts."
        actions={
          <>
            <ButtonLink href="/admin/paths" variant="outline">
              Manage learning paths
            </ButtonLink>
            <ButtonLink href="/courses" variant="outline">
              View learner catalog
            </ButtonLink>
          </>
        }
      />

      <Box
        component="section"
        aria-label="Curriculum summary"
        sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}
      >
        <Badge variant="outline">
          {curriculum.length} course{curriculum.length === 1 ? "" : "s"}
        </Badge>
        <Badge variant="success">{publishedCourses} published</Badge>
        <Badge variant="secondary">
          {curriculum.length - publishedCourses} drafts
        </Badge>
        <Badge variant="outline">
          {totalModules} module{totalModules === 1 ? "" : "s"}
        </Badge>
        <Badge variant="outline">
          {totalLessons} lesson{totalLessons === 1 ? "" : "s"}
        </Badge>
      </Box>

      <NewCoursePanel orderIndex={nextCourseOrder} />

      {curriculum.length > 0 ? (
        <Box
          component="nav"
          aria-label="Jump to course"
          sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}
        >
          {curriculum.map((course) => {
            const lessonCount = course.modules.reduce(
              (total, module) => total + module.lessons.length,
              0,
            );

            return (
              <Box
                component="a"
                key={course.id}
                href={`#course-${course.id}`}
                sx={{
                  borderRadius: "9999px",
                  border: "1px solid var(--mui-palette-divider)",
                  backgroundColor: "var(--mui-palette-background-paper)",
                  px: 1.5,
                  py: 0.5,
                  fontSize: "0.75rem",
                  fontWeight: 500,
                  color: "text.secondary",
                  "&:hover": {
                    borderColor: "var(--mui-palette-primary-main)",
                    color: "primary.main",
                  },
                  "&:focus-visible": {
                    outline: "2px solid var(--mui-palette-primary-main)",
                    outlineOffset: 2,
                  },
                }}
              >
                {course.title} · {lessonCount} lesson
                {lessonCount === 1 ? "" : "s"}
              </Box>
            );
          })}
        </Box>
      ) : null}

      <Box
        component="section"
        aria-label="Course curriculum"
        sx={{ display: "flex", flexDirection: "column", gap: 3 }}
      >
        {curriculum.map((course) => {
          const lessonCount = course.modules.reduce(
            (total, module) => total + module.lessons.length,
            0,
          );
          const nextModuleOrder =
            Math.max(0, ...course.modules.map((module) => module.orderIndex)) + 1;

          return (
            <CourseAccordion
              key={course.id}
              id={`course-${course.id}`}
              title={course.title}
              description={course.description}
              slug={course.slug}
              difficulty={course.difficulty}
              isPublished={course.isPublished}
              moduleCount={course.modules.length}
              lessonCount={lessonCount}
              actions={
                <AdminDeleteControl
                  kind="course"
                  id={course.id}
                  name={course.title}
                />
              }
            >
              {course.isPublished &&
              (course.modules.length === 0 ||
                course.modules.every((module) => module.lessons.length === 0)) ? (
                <Typography
                  component="p"
                  sx={{
                    borderRadius: "8px",
                    backgroundColor: "var(--mui-palette-warningSoft)",
                    px: 1.5,
                    py: 1,
                    fontSize: "0.875rem",
                    color: "warning.main",
                  }}
                >
                  This course is published but has no lessons yet. Add at least
                  one lesson before sharing it with learners.
                </Typography>
              ) : null}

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

              {course.modules.length > 0 ? (
                <Box
                  sx={{
                    display: "flex",
                    flexDirection: "column",
                    gap: 2,
                    borderLeft: "2px solid",
                    borderColor: "primary.main",
                    borderRadius: "0 12px 12px 0",
                    backgroundColor: "var(--mui-palette-surfaceMuted)",
                    p: { xs: 1.5, sm: 2 },
                  }}
                >
                  {course.modules.map((module) => {
                    const nextLessonOrder =
                      Math.max(
                        0,
                        ...module.lessons.map((lesson) => lesson.orderIndex),
                      ) + 1;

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
                        <Box
                          sx={{
                            display: "flex",
                            flexWrap: "wrap",
                            alignItems: "center",
                            justifyContent: "space-between",
                            gap: 1,
                          }}
                        >
                          <Typography
                            component="p"
                            sx={{
                              fontSize: "0.75rem",
                              color: "text.secondary",
                            }}
                          >
                            Deleting this module also deletes its lessons and
                            learner progress.
                          </Typography>
                          <AdminDeleteControl
                            kind="module"
                            id={module.id}
                            name={module.title}
                          />
                        </Box>

                        <Box
                          sx={{
                            display: "flex",
                            flexDirection: "column",
                            gap: 1.5,
                          }}
                        >
                          {module.lessons.map((lesson) => (
                            <AdminDisclosure
                              key={lesson.id}
                              id={`lesson-${lesson.id}`}
                              title={lesson.title || "Untitled lesson"}
                              meta={`/${lesson.slug || "no-slug"} · ${lesson.xpReward} XP · ${lesson.estimatedMinutes} min${
                                lesson.lessonType === "QUIZ"
                                  ? ` · ${lesson.quizQuestions.length} question${
                                      lesson.quizQuestions.length === 1 ? "" : "s"
                                    }`
                                  : ""
                              }`}
                              badge={
                                <LessonTypeBadge type={lesson.lessonType} />
                              }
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
                                  hintsJson: hintsJsonSchema.parse(
                                    lesson.hintsJson,
                                  ),
                                  xpReward: lesson.xpReward,
                                  estimatedMinutes: lesson.estimatedMinutes,
                                  quizPassingScore: lesson.quizPassingScore,
                                  orderIndex: lesson.orderIndex,
                                }}
                              />
                              <Box
                                sx={{
                                  display: "flex",
                                  flexWrap: "wrap",
                                  alignItems: "center",
                                  gap: 1,
                                }}
                              >
                                {lesson.lessonType === "CODING" ? (
                                  <TestHarnessPreview
                                    lessonId={lesson.id}
                                    code={lesson.testHarnessCode}
                                  />
                                ) : null}
                                {lesson.slug ? (
                                  <ButtonLink
                                    size="sm"
                                    variant="ghost"
                                    href={`/workspace/${lesson.slug}?preview=1`}
                                  >
                                    Preview as learner
                                  </ButtonLink>
                                ) : null}
                              </Box>
                              {lesson.lessonType === "QUIZ" ? (
                                <Box
                                  sx={{
                                    borderTop: "1px solid",
                                    borderColor: "divider",
                                    pt: 2,
                                  }}
                                >
                                  <QuizEditorForm
                                    lessonId={lesson.id}
                                    questions={lesson.quizQuestions}
                                  />
                                </Box>
                              ) : null}
                            </AdminDisclosure>
                          ))}
                          {module.lessons.length === 0 ? (
                            <Typography
                              component="p"
                              sx={{
                                borderRadius: "8px",
                                border: "1px dashed var(--mui-palette-divider)",
                                p: 1.5,
                                fontSize: "0.875rem",
                                color: "text.secondary",
                              }}
                            >
                              No lessons in this module yet.
                            </Typography>
                          ) : null}
                        </Box>

                        <AddLessonForm
                          moduleId={module.id}
                          orderIndex={nextLessonOrder}
                        />
                      </AdminDisclosure>
                    );
                  })}
                </Box>
              ) : null}

              <CreateModuleForm
                courseId={course.id}
                orderIndex={nextModuleOrder}
              />
            </CourseAccordion>
          );
        })}
        {curriculum.length === 0 ? (
          <EmptyState
            title="No courses yet"
            description="Create a course to start building the curriculum."
          />
        ) : null}
      </Box>
    </Box>
  );
}
