import Box from "@mui/material/Box";
import AppLink from "@/components/layout/app-link";
import Typography from "@mui/material/Typography";
import { Search } from "lucide-react";

import { Button, ButtonLink } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DifficultyBadge } from "@/components/ui/difficulty-badge";
import { EmptyState } from "@/components/ui/empty-state";
import { Input } from "@/components/ui/input";
import { PageContainer } from "@/components/ui/page-container";
import { PageHeader } from "@/components/ui/page-header";
import { Progress } from "@/components/ui/progress";
import { Select } from "@/components/ui/select";
import { requireCurrentSession } from "@/lib/get-current-session";
import { getCatalog } from "@/features/curriculum/queries/get-catalog";

export const instant = false;

export const metadata = {
  title: "Courses",
};

const difficulties = ["BEGINNER", "INTERMEDIATE", "ADVANCED"] as const;
type Difficulty = (typeof difficulties)[number];

function readParam(value: string | string[] | undefined): string {
  return typeof value === "string" ? value : "";
}

function readDifficulty(value: string | string[] | undefined): Difficulty | "" {
  return difficulties.includes(value as Difficulty)
    ? (value as Difficulty)
    : "";
}

export default async function CoursesPage({
  searchParams,
}: {
  searchParams: Promise<{
    q?: string | string[];
    difficulty?: string | string[];
  }>;
}) {
  const session = await requireCurrentSession();

  const params = await searchParams;
  const query = readParam(params.q);
  const difficulty = readDifficulty(params.difficulty);
  const courses = await getCatalog(session.user.id, {
    query,
    difficulty: difficulty || undefined,
  });

  return (
    <PageContainer size="wide">
      <Box sx={{ display: "flex", flexDirection: "column", gap: 4, py: 1 }}>
        <PageHeader
          title="Course catalog"
          description="Search published Rust courses and filter by difficulty. Open a course to see its full lesson outline."
          actions={
            <ButtonLink href="/paths" variant="outline">
              Browse learning paths
            </ButtonLink>
          }
        />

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
          <Box sx={{ minWidth: 224, flex: 1 }}>
            <Typography
              component="label"
              htmlFor="course-search"
              sx={{
                mb: 0.75,
                display: "block",
                fontSize: "0.875rem",
                fontWeight: 500,
              }}
            >
              Search
            </Typography>
            <Box sx={{ position: "relative" }}>
              <Box
                component="span"
                sx={{
                  pointerEvents: "none",
                  position: "absolute",
                  left: 12,
                  top: "50%",
                  transform: "translateY(-50%)",
                  display: "inline-flex",
                  color: "text.secondary",
                }}
              >
                <Search size={16} aria-hidden="true" />
              </Box>
              <Input
                id="course-search"
                name="q"
                defaultValue={query}
                placeholder="Course or lesson title"
                sx={{ "& input": { pl: "36px" } }}
              />
            </Box>
          </Box>
          <Box>
            <Typography
              component="label"
              htmlFor="course-difficulty"
              sx={{
                mb: 0.75,
                display: "block",
                fontSize: "0.875rem",
                fontWeight: 500,
              }}
            >
              Difficulty
            </Typography>
            <Box sx={{ width: 192 }}>
              <Select
                id="course-difficulty"
                name="difficulty"
                defaultValue={difficulty}
              >
                <option value="">All levels</option>
                <option value="BEGINNER">Beginner</option>
                <option value="INTERMEDIATE">Intermediate</option>
                <option value="ADVANCED">Advanced</option>
              </Select>
            </Box>
          </Box>
          <Button type="submit">Search</Button>
          {query || difficulty ? (
            <ButtonLink href="/courses" variant="outline">
              Clear
            </ButtonLink>
          ) : null}
        </Box>

        <Box
          component="section"
          aria-label="Courses"
          sx={{
            display: "grid",
            gap: 2,
            gridTemplateColumns: {
              xs: "1fr",
              lg: "repeat(2, minmax(0, 1fr))",
            },
          }}
        >
          {courses.map((course) => (
            <Card key={course.id}>
              <CardHeader sx={{ gap: 1.5 }}>
                <Box
                  sx={{
                    display: "flex",
                    flexWrap: "wrap",
                    alignItems: "flex-start",
                    justifyContent: "space-between",
                    gap: 1,
                  }}
                >
                  <CardTitle>
                    <AppLink
                      href={`/courses/${course.slug}`}
                      color="inherit"
                      underline="hover"
                      sx={{ textUnderlineOffset: "4px" }}
                    >
                      {course.title}
                    </AppLink>
                  </CardTitle>
                  <DifficultyBadge difficulty={course.difficulty} />
                </Box>
                <Typography
                  component="p"
                  sx={{ fontSize: "0.875rem", color: "text.secondary" }}
                >
                  {course.description}
                </Typography>
                <Typography
                  component="p"
                  sx={{ fontSize: "0.75rem", color: "text.secondary" }}
                >
                  {course.lessonCount} lessons · {course.totalMinutes} min ·{" "}
                  {course.completedLessons}/{course.lessonCount} complete
                </Typography>
              </CardHeader>
              <CardContent
                sx={{ display: "flex", flexDirection: "column", gap: 2 }}
              >
                <Progress
                  value={course.percentage}
                  aria-label={`${course.title} progress`}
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
                    {course.percentage}% complete
                  </Box>
                  <Box
                    sx={{
                      display: "flex",
                      flexWrap: "wrap",
                      alignItems: "center",
                      gap: 1,
                    }}
                  >
                    <ButtonLink
                      size="sm"
                      variant="outline"
                      href={`/courses/${course.slug}`}
                    >
                      View course
                    </ButtonLink>
                    {course.nextLesson ? (
                      <ButtonLink
                        size="sm"
                        href={`/workspace/${course.nextLesson.slug}`}
                      >
                        {course.percentage === 100
                          ? "Review course"
                          : "Continue learning"}
                      </ButtonLink>
                    ) : null}
                  </Box>
                </Box>
              </CardContent>
            </Card>
          ))}
        </Box>

        {courses.length === 0 ? (
          <EmptyState
            title="No courses match your search"
            description={
              query || difficulty
                ? "Try a different keyword or clear the difficulty filter."
                : "No published courses are available yet."
            }
            action={
              query || difficulty ? (
                <ButtonLink href="/courses" variant="outline">
                  Clear filters
                </ButtonLink>
              ) : undefined
            }
          />
        ) : null}
      </Box>
    </PageContainer>
  );
}
