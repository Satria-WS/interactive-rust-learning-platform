import { BookOpen, Clock } from "lucide-react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";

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
};

export default async function SyllabusPage() {
  const courses = await getPublicSyllabus();

  return (
    <PageContainer>
      <PageHeader
        eyebrow="Rust curriculum"
        title="Syllabus preview"
        description="Every published course, module, and lesson in KaratRust. Lessons are graded coding exercises, articles, or quizzes."
      />

      <Box sx={{ mt: 4, display: "flex", flexDirection: "column", gap: 3 }}>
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
              <CardHeader sx={{ gap: 1.5 }}>
                <Box
                  sx={{
                    display: "flex",
                    flexWrap: "wrap",
                    alignItems: "flex-start",
                    justifyContent: "space-between",
                    gap: 1.5,
                  }}
                >
                  <Box>
                    <CardTitle>{course.title}</CardTitle>
                    <Typography
                      component="p"
                      sx={{ mt: 1, fontSize: "0.875rem", color: "text.secondary" }}
                    >
                      {course.description}
                    </Typography>
                    <Box
                      component="p"
                      sx={{
                        m: 0,
                        mt: 1,
                        display: "flex",
                        flexWrap: "wrap",
                        alignItems: "center",
                        gap: 1.5,
                        fontSize: "0.75rem",
                        color: "text.secondary",
                      }}
                    >
                      <Box
                        component="span"
                        sx={{ display: "inline-flex", alignItems: "center", gap: 0.5 }}
                      >
                        <BookOpen size={14} aria-hidden="true" />
                        {lessonCount} lessons
                      </Box>
                      <Box
                        component="span"
                        sx={{ display: "inline-flex", alignItems: "center", gap: 0.5 }}
                      >
                        <Clock size={14} aria-hidden="true" />
                        {minutes} min
                      </Box>
                    </Box>
                  </Box>
                  <DifficultyBadge difficulty={course.difficulty} />
                </Box>
              </CardHeader>
              <CardContent sx={{ display: "flex", flexDirection: "column", gap: 2, pt: 0 }}>
                {course.modules.length === 0 ? (
                  <Typography component="p" sx={{ fontSize: "0.875rem", color: "text.secondary" }}>
                    Modules for this course are being prepared.
                  </Typography>
                ) : (
                  course.modules.map((module) => (
                    <Box component="section" key={module.id} aria-label={module.title}>
                      <Box
                        component="h3"
                        sx={{
                          m: 0,
                          fontSize: "0.875rem",
                          fontWeight: 600,
                          color: "text.primary",
                        }}
                      >
                        {module.title}
                      </Box>
                      {module.description ? (
                        <Typography
                          component="p"
                          sx={{ mt: 0.5, fontSize: "0.75rem", color: "text.secondary" }}
                        >
                          {module.description}
                        </Typography>
                      ) : null}
                      <Box
                        component="ul"
                        sx={{
                          m: 0,
                          mt: 1,
                          p: 0,
                          listStyle: "none",
                          borderRadius: 2,
                          border: 1,
                          borderColor: "divider",
                          "& > li + li": { borderTop: 1, borderColor: "divider" },
                        }}
                      >
                        {module.lessons.length === 0 ? (
                          <Box
                            component="li"
                            sx={{ p: 1.5, fontSize: "0.875rem", color: "text.secondary" }}
                          >
                            No lessons yet.
                          </Box>
                        ) : (
                          module.lessons.map((lesson) => (
                            <Box
                              component="li"
                              key={lesson.id}
                              sx={{
                                display: "flex",
                                flexWrap: "wrap",
                                alignItems: "center",
                                justifyContent: "space-between",
                                gap: 1,
                                p: 1.5,
                                fontSize: "0.875rem",
                              }}
                            >
                              <Box
                                component="span"
                                sx={{ fontWeight: 500, color: "text.primary" }}
                              >
                                {lesson.title}
                              </Box>
                              <Box
                                component="span"
                                sx={{ display: "flex", alignItems: "center", gap: 1 }}
                              >
                                <LessonTypeBadge type={lesson.lessonType} />
                                <Badge variant="outline">{lesson.estimatedMinutes} min</Badge>
                              </Box>
                            </Box>
                          ))
                        )}
                      </Box>
                    </Box>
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
      </Box>
    </PageContainer>
  );
}
