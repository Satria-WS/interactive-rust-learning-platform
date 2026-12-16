import Link from "next/link";
import { notFound } from "next/navigation";
import Box from "@mui/material/Box";
import AppLink from "@/components/layout/app-link";
import Typography from "@mui/material/Typography";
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
import { requireCurrentSession } from "@/lib/get-current-session";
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
  const session = await requireCurrentSession();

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
    <PageContainer>
      <Box sx={{ display: "flex", flexDirection: "column", gap: 4, py: 1 }}>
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

        <Box
          sx={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            gap: 1.5,
          }}
        >
          <DifficultyBadge difficulty={course.difficulty} />
          <Badge variant="outline">{lessons.length} lessons</Badge>
          <Badge variant="outline">{totalMinutes} min</Badge>
          <Badge variant="secondary">{course.modules.length} modules</Badge>
        </Box>

        <Card>
          <CardContent
            sx={{ display: "flex", flexDirection: "column", gap: 1.5, pt: 3 }}
          >
            <Box
              sx={{
                display: "flex",
                flexWrap: "wrap",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 1.5,
              }}
            >
              <Typography
                component="p"
                sx={{
                  fontSize: "0.875rem",
                  fontWeight: 600,
                  color: "text.primary",
                }}
              >
                {completed} of {lessons.length} lessons complete
              </Typography>
              <Box
                component="span"
                sx={{ fontSize: "0.875rem", color: "text.secondary" }}
              >
                {percentage}%
              </Box>
            </Box>
            <Progress
              value={percentage}
              aria-label={`${course.title} progress`}
            />
            {nextLesson ? (
              <Typography
                component="p"
                sx={{ fontSize: "0.875rem", color: "text.secondary" }}
              >
                Next:{" "}
                <Box
                  component="span"
                  sx={{ fontWeight: 500, color: "text.primary" }}
                >
                  {nextLesson.lesson.title}
                </Box>
              </Typography>
            ) : (
              <Typography
                component="p"
                sx={{
                  fontSize: "0.875rem",
                  fontWeight: 500,
                  color: "success.main",
                }}
              >
                Course complete
              </Typography>
            )}
          </CardContent>
        </Card>

        <Box
          component="form"
          method="get"
          sx={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "flex-end",
            gap: 1.5,
            borderRadius: "12px",
            border: "1px solid var(--mui-palette-divider)",
            backgroundColor: "var(--mui-palette-background-paper)",
            p: 2,
          }}
        >
          <Box>
            <Typography
              component="label"
              htmlFor="challenge-difficulty"
              sx={{
                mb: 0.75,
                display: "block",
                fontSize: "0.875rem",
                fontWeight: 500,
              }}
            >
              Challenge difficulty
            </Typography>
            <Box sx={{ width: 192 }}>
              <Select
                id="challenge-difficulty"
                name="difficulty"
                defaultValue={difficultyFilter}
              >
                <option value="">All levels</option>
                <option value="BEGINNER">Easy</option>
                <option value="INTERMEDIATE">Medium</option>
                <option value="ADVANCED">Hard</option>
              </Select>
            </Box>
          </Box>
          <Box>
            <Typography
              component="label"
              htmlFor="challenge-status"
              sx={{
                mb: 0.75,
                display: "block",
                fontSize: "0.875rem",
                fontWeight: 500,
              }}
            >
              Challenge status
            </Typography>
            <Box sx={{ width: 192 }}>
              <Select
                id="challenge-status"
                name="status"
                defaultValue={statusFilter}
              >
                <option value="">All statuses</option>
                <option value="NOT_STARTED">Not started</option>
                <option value="IN_PROGRESS">In progress</option>
                <option value="COMPLETED">Completed</option>
              </Select>
            </Box>
          </Box>
          <Button type="submit">Apply filters</Button>
          {difficultyFilter || statusFilter ? (
            <Button asChild variant="outline">
              <Link href={`/courses/${course.slug}`}>Clear</Link>
            </Button>
          ) : null}
        </Box>

        <Box
          component="section"
          aria-labelledby="course-modules"
          sx={{ display: "flex", flexDirection: "column", gap: 2 }}
        >
          <Typography
            id="course-modules"
            component="h2"
            sx={{
              fontSize: "1.25rem",
              lineHeight: "1.75rem",
              fontWeight: 700,
              color: "text.primary",
            }}
          >
            Course outline
          </Typography>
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
                  <CardTitle sx={{ fontSize: "1rem", lineHeight: "1.5rem" }}>
                    {module.title}
                  </CardTitle>
                  {module.description ? (
                    <Typography
                      component="p"
                      sx={{ fontSize: "0.875rem", color: "text.secondary" }}
                    >
                      {module.description}
                    </Typography>
                  ) : null}
                </CardHeader>
                <CardContent>
                  {module.lessons.length === 0 ? (
                    <Typography
                      component="p"
                      sx={{ fontSize: "0.875rem", color: "text.secondary" }}
                    >
                      No lessons yet.
                    </Typography>
                  ) : (
                    <Box
                      component="ul"
                      sx={{
                        listStyle: "none",
                        margin: 0,
                        padding: 0,
                        overflow: "hidden",
                        borderRadius: "8px",
                        border: "1px solid var(--mui-palette-divider)",
                        "& > li + li": {
                          borderTop: "1px solid var(--mui-palette-divider)",
                        },
                      }}
                    >
                      {module.lessons.map((lesson) => {
                        const lessonCompleted =
                          lesson.lessonProgress[0]?.status === "COMPLETED";
                        return (
                          <Box component="li" key={lesson.id}>
                            <AppLink
                              href={`/workspace/${lesson.slug}`}
                              underline="none"
                              sx={{
                                display: "flex",
                                flexWrap: "wrap",
                                alignItems: "center",
                                justifyContent: "space-between",
                                gap: 1.5,
                                p: 1.5,
                                fontSize: "0.875rem",
                                color: "inherit",
                                transition: "background-color 150ms",
                                "&:hover": {
                                  backgroundColor: "var(--mui-palette-surfaceMuted)",
                                },
                                "&:focus-visible": {
                                  outline: "2px solid var(--mui-palette-primary-main)",
                                  outlineOffset: 2,
                                },
                              }}
                            >
                              <Box
                                component="span"
                                sx={{
                                  display: "flex",
                                  minWidth: 0,
                                  alignItems: "center",
                                  gap: 1,
                                }}
                              >
                                {lessonCompleted ? (
                                  <Box
                                    component="span"
                                    sx={{
                                      display: "inline-flex",
                                      flexShrink: 0,
                                      color: "success.main",
                                    }}
                                  >
                                    <CheckCircle2
                                      size={16}
                                      aria-label="Completed"
                                    />
                                  </Box>
                                ) : (
                                  <Box
                                    component="span"
                                    sx={{
                                      display: "inline-flex",
                                      flexShrink: 0,
                                      color: "text.secondary",
                                    }}
                                  >
                                    <Circle size={16} aria-hidden="true" />
                                  </Box>
                                )}
                                <Box
                                  component="span"
                                  sx={{
                                    width: 28,
                                    flexShrink: 0,
                                    fontSize: "0.75rem",
                                    fontVariantNumeric: "tabular-nums",
                                    color: "text.secondary",
                                  }}
                                >
                                  {String(
                                    challengeIndexBySlug.get(lesson.slug) ?? 0,
                                  ).padStart(2, "0")}
                                </Box>
                                <Box
                                  component="span"
                                  sx={{
                                    overflow: "hidden",
                                    textOverflow: "ellipsis",
                                    whiteSpace: "nowrap",
                                    fontWeight: 500,
                                    color: "text.primary",
                                  }}
                                >
                                  {lesson.title}
                                </Box>
                              </Box>
                              <Box
                                component="span"
                                sx={{
                                  display: "flex",
                                  flexShrink: 0,
                                  alignItems: "center",
                                  gap: 1,
                                }}
                              >
                                <LessonTypeBadge type={lesson.lessonType} />
                                <DifficultyBadge
                                  difficulty={lesson.challengeDifficulty}
                                />
                                <Box
                                  component="span"
                                  sx={{
                                    fontSize: "0.75rem",
                                    color: "text.secondary",
                                  }}
                                >
                                  {lesson.estimatedMinutes} min ·{" "}
                                  {lesson.xpReward} XP
                                </Box>
                              </Box>
                            </AppLink>
                          </Box>
                        );
                      })}
                    </Box>
                  )}
                </CardContent>
              </Card>
            ))
          )}
        </Box>
      </Box>
    </PageContainer>
  );
}
