import Box from "@mui/material/Box";

import AppLink from "@/components/layout/app-link";
import NextLink from "@/components/layout/mui-link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DifficultyBadge } from "@/components/ui/difficulty-badge";
import { Progress } from "@/components/ui/progress";

import type { LearningPathProgress } from "../types/learning-path.types";

export function LearningPathCard({ path }: { path: LearningPathProgress }) {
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
        <Box>
          <CardTitle>
            <AppLink
              href={`/paths/${path.slug}`}
              underline="hover"
              sx={{ color: "inherit", textUnderlineOffset: 4 }}
            >
              {path.title}
            </AppLink>
          </CardTitle>
          <Box
            component="p"
            sx={{ m: 0, mt: 1, fontSize: "0.875rem", color: "text.secondary" }}
          >
            {path.description}
          </Box>
          <Box
            component="p"
            sx={{ m: 0, mt: 1, fontSize: "0.75rem", color: "text.secondary" }}
          >
            {path.courseCount} {path.courseCount === 1 ? "course" : "courses"} ·{" "}
            {path.lessonCount} {path.lessonCount === 1 ? "lesson" : "lessons"} ·{" "}
            {path.totalMinutes} min
          </Box>
        </Box>
        <DifficultyBadge difficulty={path.difficulty} />
      </CardHeader>
      <CardContent sx={{ display: "flex", flexDirection: "column", gap: 2, pt: 0 }}>
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 2,
            fontSize: "0.875rem",
          }}
        >
          <Box component="p" sx={{ m: 0, fontWeight: 600, color: "text.primary" }}>
            {path.completedLessons} of {path.lessonCount} lessons complete
          </Box>
          <Box component="span" sx={{ color: "text.secondary" }}>
            {path.percentage}%
          </Box>
        </Box>
        <Progress value={path.percentage} aria-label={`${path.title} progress`} />
        <Box sx={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 1.5 }}>
          {path.nextLesson ? (
            <Button asChild size="sm">
              <NextLink href={`/workspace/${path.nextLesson.lessonSlug}`}>
                {path.completedLessons > 0 ? "Continue path" : "Start path"}
              </NextLink>
            </Button>
          ) : path.isComplete ? (
            <Badge variant="success">Path complete</Badge>
          ) : (
            <Box component="span" sx={{ fontSize: "0.875rem", color: "text.secondary" }}>
              {path.courseCount === 0
                ? "No published courses yet"
                : "No lessons available yet"}
            </Box>
          )}
        </Box>
      </CardContent>
    </Card>
  );
}
