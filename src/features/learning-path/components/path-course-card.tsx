import Box from "@mui/material/Box";

import AppLink from "@/components/layout/app-link";
import NextLink from "@/components/layout/mui-link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DifficultyBadge } from "@/components/ui/difficulty-badge";
import { Progress } from "@/components/ui/progress";

import type { PathCourseProgress } from "../types/learning-path.types";

function statusBadge(course: PathCourseProgress) {
  if (course.isComplete) {
    return <Badge variant="success">Completed</Badge>;
  }
  if (course.completedLessons > 0) {
    return <Badge variant="secondary">In progress</Badge>;
  }
  return <Badge variant="outline">Not started</Badge>;
}

export function PathCourseCard({ course }: { course: PathCourseProgress }) {
  return (
    <Card>
      <CardHeader
        sx={{
          gap: 2,
          flexDirection: { xs: "column", sm: "row" },
          alignItems: { sm: "flex-start" },
          justifyContent: { sm: "space-between" },
        }}
      >
        <Box sx={{ display: "flex", alignItems: "flex-start", gap: 2 }}>
          <Box
            component="span"
            aria-hidden="true"
            sx={{
              display: "flex",
              width: 36,
              height: 36,
              flexShrink: 0,
              alignItems: "center",
              justifyContent: "center",
              borderRadius: "50%",
              backgroundColor: "brandSoft",
              fontSize: "0.875rem",
              fontWeight: 700,
              color: "primary.main",
            }}
          >
            {course.position}
          </Box>
          <Box>
            <CardTitle>
              <AppLink
                href={`/courses/${course.slug}`}
                underline="hover"
                sx={{ color: "inherit", textUnderlineOffset: 4 }}
              >
                {course.title}
              </AppLink>
            </CardTitle>
            <Box
              component="p"
              sx={{ m: 0, mt: 0.5, fontSize: "0.875rem", color: "text.secondary" }}
            >
              {course.description}
            </Box>
            <Box
              component="p"
              sx={{
                m: 0,
                mt: 1,
                display: "flex",
                flexWrap: "wrap",
                alignItems: "center",
                gap: 1,
                fontSize: "0.75rem",
                color: "text.secondary",
              }}
            >
              <Box component="span">
                {course.lessonCount}{" "}
                {course.lessonCount === 1 ? "lesson" : "lessons"} ·{" "}
                {course.totalMinutes} min
              </Box>
              <DifficultyBadge difficulty={course.difficulty} />
            </Box>
          </Box>
        </Box>
        {statusBadge(course)}
      </CardHeader>
      <CardContent sx={{ display: "flex", flexDirection: "column", gap: 1.5, pt: 0 }}>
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
          <Box component="span" sx={{ fontSize: "0.875rem", color: "text.secondary" }}>
            {course.completedLessons} of {course.lessonCount} lessons complete{" "}
            · {course.percentage}%
          </Box>
          {course.nextLesson ? (
            <Button asChild variant="outline" size="sm">
              <NextLink href={`/workspace/${course.nextLesson.slug}`}>
                {course.completedLessons > 0 ? "Continue course" : "Start course"}
              </NextLink>
            </Button>
          ) : course.isComplete ? (
            <Box component="span" sx={{ fontSize: "0.875rem", fontWeight: 500, color: "success.main" }}>
              All lessons complete
            </Box>
          ) : (
            <Box component="span" sx={{ fontSize: "0.875rem", color: "text.secondary" }}>
              No lessons yet
            </Box>
          )}
        </Box>
      </CardContent>
    </Card>
  );
}
