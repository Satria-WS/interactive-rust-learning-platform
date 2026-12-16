import Link from "next/link";
import Box from "@mui/material/Box";
import AppLink from "@/components/layout/app-link";
import Typography from "@mui/material/Typography";
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Flame,
  RotateCcw,
  Sparkles,
  Trophy,
  XCircle,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DifficultyBadge } from "@/components/ui/difficulty-badge";
import { EmptyState } from "@/components/ui/empty-state";
import { LessonTypeBadge } from "@/components/ui/lesson-type-badge";
import { PageContainer } from "@/components/ui/page-container";
import { PageHeader } from "@/components/ui/page-header";
import { Progress } from "@/components/ui/progress";
import { StatCard } from "@/components/ui/stat-card";
import { requireCurrentSession } from "@/lib/get-current-session";
import { getCoursesWithProgress } from "@/features/curriculum/queries/get-courses-with-progress";
import { getRecentSubmissions } from "@/features/progress/queries/get-recent-submissions";
import { getUserStats } from "@/features/progress/queries/get-user-stats";

export const instant = false;

export const metadata = {
  title: "Learn",
};

function formatRelativeTime(date: Date): string {
  const elapsedSeconds = Math.max(
    0,
    Math.floor((Date.now() - date.getTime()) / 1000),
  );
  if (elapsedSeconds < 60) return "Just now";
  if (elapsedSeconds < 60 * 60) {
    const minutes = Math.floor(elapsedSeconds / 60);
    return `${minutes} minute${minutes === 1 ? "" : "s"} ago`;
  }
  if (elapsedSeconds < 24 * 60 * 60) {
    const hours = Math.floor(elapsedSeconds / (60 * 60));
    return `${hours} hour${hours === 1 ? "" : "s"} ago`;
  }
  const days = Math.floor(elapsedSeconds / (24 * 60 * 60));
  if (days === 1) return "Yesterday";
  if (days < 7) return `${days} days ago`;
  return date.toLocaleDateString();
}

const linkSx = {
  fontWeight: 600,
  color: "primary.main",
  textUnderlineOffset: "4px",
} as const;

export default async function LearnPage() {
  const session = await requireCurrentSession();

  const [stats, courses, recentSubmissions] = await Promise.all([
    getUserStats(session.user.id),
    getCoursesWithProgress(session.user.id),
    getRecentSubmissions(session.user.id, 3),
  ]);

  const allLessons = courses.flatMap((course) =>
    course.modules.flatMap((module) =>
      module.lessons.map((lesson) => ({ course, module, lesson })),
    ),
  );
  const nextLesson = allLessons.find(
    ({ lesson }) => lesson.lessonProgress[0]?.status !== "COMPLETED",
  );
  const firstLesson = allLessons[0];
  const allComplete = allLessons.length > 0 && !nextLesson;

  return (
    <PageContainer size="wide">
      <Box sx={{ display: "flex", flexDirection: "column", gap: 4, py: 1 }}>
        <PageHeader
          eyebrow={`Welcome back, ${session.user.name}`}
          title="Your learning dashboard"
          description="Pick up where you left off, or review a course you have already started."
          actions={
            nextLesson ? (
              <Button asChild>
                <Link href={`/workspace/${nextLesson.lesson.slug}`}>
                  Continue learning
                  <ArrowRight aria-hidden="true" />
                </Link>
              </Button>
            ) : null
          }
        />

        <Box
          sx={{
            display: "grid",
            gap: 2,
            gridTemplateColumns: {
              xs: "1fr",
              sm: "repeat(2, minmax(0, 1fr))",
              lg: "repeat(4, minmax(0, 1fr))",
            },
          }}
        >
          <StatCard
            label="Level"
            value={stats.levelProgress.level}
            hint={`${stats.levelProgress.xpIntoLevel}/${stats.levelProgress.xpForNextLevel} XP to level ${stats.levelProgress.level + 1}`}
            icon={<Trophy />}
          />
          <StatCard
            label="Total XP"
            value={stats.totalXp}
            hint={`+${stats.xpEarnedLast30Days} in the last 30 days`}
            icon={<Sparkles />}
          />
          <StatCard
            label="Streak"
            value={`${stats.currentStreak} days`}
            hint={`Best run: ${stats.longestStreak} days`}
            icon={<Flame />}
          />
          <StatCard
            label="Lessons"
            value={stats.completedLessons}
            hint={`${stats.unlockedAchievementCount} achievements unlocked`}
            icon={<BookOpen />}
          />
        </Box>

        {nextLesson ? (
          <Card
            sx={{
              overflow: "hidden",
              borderColor:
                "color-mix(in srgb, var(--mui-palette-primary-main) 20%, transparent)",
            }}
          >
            <CardContent
              sx={{
                display: "flex",
                flexWrap: "wrap",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 2.5,
                backgroundColor: "var(--mui-palette-brandSoft)",
                p: 3,
              }}
            >
              <Box sx={{ minWidth: 0 }}>
                <Typography
                  component="p"
                  sx={{
                    fontSize: "0.75rem",
                    fontWeight: 600,
                    textTransform: "uppercase",
                    letterSpacing: "0.025em",
                    color: "primary.main",
                  }}
                >
                  Next up
                </Typography>
                <Typography
                  component="h2"
                  sx={{
                    mt: 0.5,
                    fontSize: "1.25rem",
                    lineHeight: "1.75rem",
                    fontWeight: 700,
                    color: "text.primary",
                  }}
                >
                  {nextLesson.lesson.title}
                </Typography>
                <Typography
                  component="p"
                  sx={{ mt: 0.5, fontSize: "0.875rem", color: "text.secondary" }}
                >
                  {nextLesson.course.title} · {nextLesson.module.title}
                </Typography>
                <Box
                  sx={{
                    mt: 1.5,
                    display: "flex",
                    flexWrap: "wrap",
                    alignItems: "center",
                    gap: 1,
                  }}
                >
                  <LessonTypeBadge type={nextLesson.lesson.lessonType} />
                  <Badge variant="outline">
                    {nextLesson.lesson.xpReward} XP
                  </Badge>
                </Box>
              </Box>
              <Button asChild size="lg">
                <Link href={`/workspace/${nextLesson.lesson.slug}`}>
                  Start lesson
                  <ArrowRight aria-hidden="true" />
                </Link>
              </Button>
            </CardContent>
          </Card>
        ) : (
          <Card>
            <CardContent
              sx={{
                display: "flex",
                flexWrap: "wrap",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 2,
                pt: 3,
              }}
            >
              <Box>
                <Typography
                  component="p"
                  sx={{ fontWeight: 600, color: "text.primary" }}
                >
                  {allComplete ? "All caught up" : "No published lessons yet"}
                </Typography>
                <Typography
                  component="p"
                  sx={{ mt: 0.5, fontSize: "0.875rem", color: "text.secondary" }}
                >
                  {allComplete
                    ? "You have completed every lesson in the published curriculum. Revisit a course to keep practicing."
                    : "The curriculum is still being prepared. Check back soon."}
                </Typography>
              </Box>
              {firstLesson ? (
                <Button asChild variant="outline">
                  <Link href={`/workspace/${firstLesson.lesson.slug}`}>
                    Review first lesson
                  </Link>
                </Button>
              ) : null}
            </CardContent>
          </Card>
        )}

        <Box
          component="section"
          aria-labelledby="courses-heading"
          sx={{ display: "flex", flexDirection: "column", gap: 2 }}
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
              id="courses-heading"
              component="h2"
              sx={{
                fontSize: "1.25rem",
                lineHeight: "1.75rem",
                fontWeight: 700,
                color: "text.primary",
              }}
            >
              Your courses
            </Typography>
            <AppLink
              href="/courses"
              underline="hover"
              sx={{ ...linkSx, fontSize: "0.875rem" }}
            >
              Browse catalog
            </AppLink>
          </Box>

          <Box
            sx={{
              display: "grid",
              gap: 2,
              gridTemplateColumns: {
                xs: "1fr",
                md: "repeat(2, minmax(0, 1fr))",
              },
            }}
          >
            {courses.map((course) => {
              const lessons = course.modules.flatMap(
                (module) => module.lessons,
              );
              const completed = lessons.filter(
                (lesson) => lesson.lessonProgress[0]?.status === "COMPLETED",
              ).length;
              const percentage = lessons.length
                ? Math.round((completed / lessons.length) * 100)
                : 0;
              const courseNextLesson =
                lessons.find(
                  (lesson) => lesson.lessonProgress[0]?.status !== "COMPLETED",
                ) ?? lessons[0];

              return (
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
                  </CardHeader>
                  <CardContent
                    sx={{ display: "flex", flexDirection: "column", gap: 2 }}
                  >
                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: 1.5,
                        fontSize: "0.875rem",
                      }}
                    >
                      <Box
                        component="span"
                        sx={{ fontWeight: 600, color: "text.primary" }}
                      >
                        {completed} of {lessons.length} lessons
                      </Box>
                      <Box component="span" sx={{ color: "text.secondary" }}>
                        {percentage}%
                      </Box>
                    </Box>
                    <Progress
                      value={percentage}
                      aria-label={`${course.title} progress`}
                    />
                    <Box
                      sx={{
                        display: "flex",
                        flexWrap: "wrap",
                        alignItems: "center",
                        gap: 1,
                      }}
                    >
                      <Button asChild size="sm" variant="outline">
                        <Link href={`/courses/${course.slug}`}>View course</Link>
                      </Button>
                      {courseNextLesson ? (
                        <Button asChild size="sm">
                          <Link href={`/workspace/${courseNextLesson.slug}`}>
                            {completed === 0
                              ? "Start course"
                              : completed === lessons.length
                                ? "Review course"
                                : "Continue course"}
                          </Link>
                        </Button>
                      ) : null}
                    </Box>
                  </CardContent>
                </Card>
              );
            })}
          </Box>

          {courses.length === 0 ? (
            <EmptyState
              title="No published courses yet"
              description="The curriculum is still being prepared. Check back soon."
            />
          ) : null}
        </Box>

        <Box
          component="section"
          aria-labelledby="badges-heading"
          sx={{ display: "flex", flexDirection: "column", gap: 1.5 }}
        >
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
              id="badges-heading"
              component="h2"
              sx={{
                fontSize: "1.25rem",
                lineHeight: "1.75rem",
                fontWeight: 700,
                color: "text.primary",
              }}
            >
              Achievements
            </Typography>
            <AppLink
              href="/profile#achievements"
              underline="hover"
              sx={{ ...linkSx, fontSize: "0.875rem" }}
            >
              View all achievements
            </AppLink>
          </Box>
          {stats.achievements.length > 0 ? (
            <Box
              component="ul"
              sx={{
                display: "flex",
                flexWrap: "wrap",
                gap: 1,
                listStyle: "none",
                margin: 0,
                padding: 0,
              }}
            >
              {stats.achievements.slice(0, 6).map((achievement) => (
                <Box component="li" key={achievement.slug}>
                  <Badge variant="secondary">
                    <Box
                      component="span"
                      sx={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: 0.75,
                      }}
                    >
                      <span aria-hidden="true">{achievement.icon}</span>
                      {achievement.title}
                    </Box>
                  </Badge>
                </Box>
              ))}
            </Box>
          ) : (
            <Typography
              component="p"
              sx={{ fontSize: "0.875rem", color: "text.secondary" }}
            >
              No badges yet — complete your first lesson to earn one.
            </Typography>
          )}
        </Box>

        <Box
          component="section"
          aria-labelledby="recent-heading"
          sx={{ display: "flex", flexDirection: "column", gap: 1.5 }}
        >
          <Typography
            id="recent-heading"
            component="h2"
            sx={{
              fontSize: "1.25rem",
              lineHeight: "1.75rem",
              fontWeight: 700,
              color: "text.primary",
            }}
          >
            Recent submissions
          </Typography>
          {recentSubmissions.length > 0 ? (
            <Box
              component="ul"
              sx={{
                listStyle: "none",
                margin: 0,
                padding: 0,
                overflow: "hidden",
                borderRadius: "12px",
                border: "1px solid var(--mui-palette-divider)",
                backgroundColor: "var(--mui-palette-background-paper)",
                "& > li + li": {
                  borderTop: "1px solid var(--mui-palette-divider)",
                },
              }}
            >
              {recentSubmissions.map((submission) => {
                const completed =
                  submission.lesson.lessonProgress[0]?.status === "COMPLETED";
                const passedOrCompleted = submission.isPassed || completed;
                const testTotal =
                  submission.testCounts.passed +
                  submission.testCounts.failed +
                  submission.testCounts.ignored;

                return (
                  <Box
                    component="li"
                    key={submission.id}
                    sx={{
                      display: "flex",
                      flexWrap: "wrap",
                      alignItems: "center",
                      justifyContent: "space-between",
                      gap: 1.5,
                      p: 2,
                    }}
                  >
                    <Box
                      sx={{
                        display: "flex",
                        minWidth: 0,
                        alignItems: "center",
                        gap: 1.5,
                      }}
                    >
                      {passedOrCompleted ? (
                        <Box
                          component="span"
                          sx={{
                            display: "inline-flex",
                            flexShrink: 0,
                            color: "success.main",
                          }}
                        >
                          <CheckCircle2 size={16} aria-label="Passed" />
                        </Box>
                      ) : (
                        <Box
                          component="span"
                          sx={{
                            display: "inline-flex",
                            flexShrink: 0,
                            color: "error.main",
                          }}
                        >
                          <XCircle size={16} aria-label="Failed" />
                        </Box>
                      )}
                      <Box sx={{ minWidth: 0 }}>
                        <AppLink
                          href={`/workspace/${submission.lesson.slug}`}
                          color="inherit"
                          underline="hover"
                          sx={{
                            fontWeight: 500,
                            color: "text.primary",
                            textUnderlineOffset: "4px",
                          }}
                        >
                          {submission.lesson.title}
                        </AppLink>
                        <Typography
                          component="p"
                          sx={{
                            mt: 0.25,
                            fontSize: "0.75rem",
                            color: "text.secondary",
                          }}
                        >
                          {completed && !submission.isPassed
                            ? "Completed since"
                            : testTotal > 0
                              ? `${submission.testCounts.passed}/${testTotal} tests passed`
                              : submission.isPassed
                                ? "Passed"
                                : "Needs another attempt"}
                          {" · "}
                          {formatRelativeTime(submission.createdAt)}
                        </Typography>
                      </Box>
                    </Box>
                    <Button asChild size="sm" variant="outline">
                      <Link href={`/workspace/${submission.lesson.slug}`}>
                        {passedOrCompleted ? (
                          <>
                            Review
                            <ArrowRight aria-hidden="true" />
                          </>
                        ) : (
                          <>
                            <RotateCcw aria-hidden="true" />
                            Retry
                          </>
                        )}
                      </Link>
                    </Button>
                  </Box>
                );
              })}
            </Box>
          ) : (
            <EmptyState
              title="No attempts yet"
              description="Submit a coding solution to see your attempt here. Running code does not create a submission."
            />
          )}
        </Box>
      </Box>
    </PageContainer>
  );
}
