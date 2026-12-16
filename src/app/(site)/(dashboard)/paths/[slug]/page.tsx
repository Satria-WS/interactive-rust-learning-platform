import Link from "next/link";
import { notFound } from "next/navigation";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { ArrowLeft, ArrowRight } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { DifficultyBadge } from "@/components/ui/difficulty-badge";
import { EmptyState } from "@/components/ui/empty-state";
import { PageContainer } from "@/components/ui/page-container";
import { PageHeader } from "@/components/ui/page-header";
import { Progress } from "@/components/ui/progress";
import { requireCurrentSession } from "@/lib/get-current-session";
import { PathCourseCard } from "@/features/learning-path/components/path-course-card";
import { getLearningPathBySlug } from "@/features/learning-path/queries/get-learning-path-by-slug";
import type { LearningPathProgress } from "@/features/learning-path/types/learning-path.types";

export const instant = false;

export const metadata = {
  title: "Learning path",
};

export default async function LearningPathPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const session = await requireCurrentSession();

  const { slug } = await params;
  const path: LearningPathProgress | null = await getLearningPathBySlug(
    session.user.id,
    slug,
  );
  if (!path) notFound();

  return (
    <PageContainer>
      <Box sx={{ display: "flex", flexDirection: "column", gap: 4, py: 1 }}>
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

        <Box
          sx={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            gap: 1,
          }}
        >
          <DifficultyBadge difficulty={path.difficulty} />
          <Badge variant="outline">{path.courseCount} courses</Badge>
          <Badge variant="outline">{path.lessonCount} lessons</Badge>
          <Badge variant="outline">{path.totalMinutes} min</Badge>
        </Box>

        <Box component="section" aria-label="Path progress">
          <Card>
            <CardContent
              sx={{
                display: "flex",
                flexDirection: "column",
                gap: 2.5,
                pt: 3,
              }}
            >
              <Box
                sx={{
                  display: "grid",
                  gap: 2,
                  gridTemplateColumns: {
                    xs: "1fr",
                    sm: "repeat(3, minmax(0, 1fr))",
                  },
                }}
              >
                <Box>
                  <Typography
                    component="p"
                    sx={{
                      fontSize: "0.75rem",
                      fontWeight: 500,
                      textTransform: "uppercase",
                      letterSpacing: "0.025em",
                      color: "text.secondary",
                    }}
                  >
                    Path progress
                  </Typography>
                  <Typography
                    component="p"
                    sx={{
                      mt: 0.5,
                      fontSize: "1.5rem",
                      lineHeight: "2rem",
                      fontWeight: 700,
                      color: "text.primary",
                    }}
                  >
                    {path.percentage}%
                  </Typography>
                </Box>
                <Box>
                  <Typography
                    component="p"
                    sx={{
                      fontSize: "0.75rem",
                      fontWeight: 500,
                      textTransform: "uppercase",
                      letterSpacing: "0.025em",
                      color: "text.secondary",
                    }}
                  >
                    Lessons
                  </Typography>
                  <Typography
                    component="p"
                    sx={{
                      mt: 0.5,
                      fontSize: "1.5rem",
                      lineHeight: "2rem",
                      fontWeight: 700,
                      color: "text.primary",
                    }}
                  >
                    {path.completedLessons} / {path.lessonCount}
                  </Typography>
                </Box>
                <Box>
                  <Typography
                    component="p"
                    sx={{
                      fontSize: "0.75rem",
                      fontWeight: 500,
                      textTransform: "uppercase",
                      letterSpacing: "0.025em",
                      color: "text.secondary",
                    }}
                  >
                    Courses
                  </Typography>
                  <Typography
                    component="p"
                    sx={{
                      mt: 0.5,
                      fontSize: "1.5rem",
                      lineHeight: "2rem",
                      fontWeight: 700,
                      color: "text.primary",
                    }}
                  >
                    {path.completedCourses} / {path.courseCount}
                  </Typography>
                </Box>
              </Box>
              <Progress
                value={path.percentage}
                aria-label={`${path.title} total progress`}
              />
              <Box
                sx={{
                  display: "flex",
                  flexWrap: "wrap",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: 1.5,
                }}
              >
                <Box
                  component="span"
                  sx={{ fontSize: "0.875rem", color: "text.secondary" }}
                >
                  {path.totalMinutes} min estimated ·{" "}
                  {path.nextLesson
                    ? `Next: ${path.nextLesson.lessonTitle}`
                    : path.isComplete
                      ? "Every lesson complete"
                      : "No lessons available yet"}
                </Box>
                {path.isComplete ? (
                  <Badge variant="success">Path complete</Badge>
                ) : null}
              </Box>
            </CardContent>
          </Card>
        </Box>

        <Box
          component="section"
          aria-labelledby="path-courses"
          sx={{ display: "flex", flexDirection: "column", gap: 2 }}
        >
          <Typography
            id="path-courses"
            component="h2"
            sx={{
              fontSize: "1.25rem",
              lineHeight: "1.75rem",
              fontWeight: 700,
              color: "text.primary",
            }}
          >
            Course sequence
          </Typography>
          {path.courses.length > 0 ? (
            <Box
              component="ol"
              sx={{
                display: "flex",
                flexDirection: "column",
                gap: 2,
                listStyle: "none",
                margin: 0,
                padding: 0,
              }}
            >
              {path.courses.map((course) => (
                <Box component="li" key={course.id}>
                  <PathCourseCard course={course} />
                </Box>
              ))}
            </Box>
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
        </Box>
      </Box>
    </PageContainer>
  );
}
