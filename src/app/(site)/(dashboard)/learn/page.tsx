import Box from "@mui/material/Box";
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

import AppLink from "@/components/layout/app-link";
import { fredoka } from "@/components/landing/landing-font";
import {
  LEARN_DISPLAY_FONT,
  learnClayButton,
  learnClayLabel,
  learnClaySurface,
  learnIconTile,
  learnMix,
  learnToken,
  type LearnClayTone,
} from "@/components/learn/learn-styles";
import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DifficultyBadge } from "@/components/ui/difficulty-badge";
import { LessonTypeBadge } from "@/components/ui/lesson-type-badge";
import { PageContainer } from "@/components/ui/page-container";
import { Progress } from "@/components/ui/progress";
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
  fontWeight: 700,
  color: "var(--landing-tangerine-dark)",
  textUnderlineOffset: "4px",
  textDecorationColor: learnMix("tangerine", 40),
  "&:hover": { color: "var(--landing-ink)" },
} as const;

const sectionHeadingSx = {
  fontFamily: LEARN_DISPLAY_FONT,
  fontSize: "1.5rem",
  lineHeight: 1.2,
  fontWeight: 700,
  letterSpacing: "-0.01em",
  color: "var(--landing-ink)",
} as const;

const COURSE_TONES: readonly LearnClayTone[] = [
  "peach",
  "butter",
  "mint",
  "sky",
  "coral",
];

const STAT_TONES: readonly LearnClayTone[] = [
  "butter",
  "mint",
  "coral",
  "sky",
];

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

  const statCards = [
    {
      label: "Level",
      value: stats.levelProgress.level,
      hint: `${stats.levelProgress.xpIntoLevel}/${stats.levelProgress.xpForNextLevel} XP to level ${stats.levelProgress.level + 1}`,
      icon: <Trophy />,
    },
    {
      label: "Total XP",
      value: stats.totalXp,
      hint: `+${stats.xpEarnedLast30Days} in the last 30 days`,
      icon: <Sparkles />,
    },
    {
      label: "Streak",
      value: `${stats.currentStreak} days`,
      hint: `Best run: ${stats.longestStreak} days`,
      icon: <Flame />,
    },
    {
      label: "Lessons",
      value: stats.completedLessons,
      hint: `${stats.unlockedAchievementCount} achievements unlocked`,
      icon: <BookOpen />,
    },
  ];

  return (
    <Box
      className={fredoka.variable}
      sx={{
        position: "relative",
        overflow: "hidden",
        backgroundColor: learnToken("canvas"),
        color: learnToken("ink"),
        backgroundImage: [
          `radial-gradient(circle at 92% 2%, ${learnMix("coral", 18)} 0, transparent 26%)`,
          `radial-gradient(circle at 2% 42%, ${learnMix("sky", 20)} 0, transparent 22%)`,
          `radial-gradient(circle at 92% 84%, ${learnMix("butter", 24)} 0, transparent 26%)`,
        ].join(", "),
      }}
    >
      <Box
        aria-hidden="true"
        sx={{
          position: "absolute",
          top: { xs: -120, sm: -80, md: 24 },
          left: { xs: -130, sm: -100, md: -120 },
          width: { xs: 250, md: 320 },
          height: { xs: 250, md: 320 },
          borderRadius: "46% 54% 63% 37% / 42% 48% 52% 58%",
          backgroundColor: learnMix("butter", 28),
          transform: "rotate(-12deg)",
        }}
      />
      <Box
        aria-hidden="true"
        sx={{
          position: "absolute",
          top: { xs: 220, sm: 160, md: 96 },
          right: { xs: -90, md: -72 },
          width: { xs: 160, md: 210 },
          height: { xs: 160, md: 210 },
          borderRadius: "50%",
          backgroundColor: learnMix("coral", 20),
        }}
      />

      <PageContainer size="wide" sx={{ position: "relative", py: { xs: 4, md: 5 } }}>
        <Box sx={{ display: "flex", flexDirection: "column", gap: 4 }}>
          <Box
            component="header"
            sx={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "flex-end",
              justifyContent: "space-between",
              gap: 2.5,
            }}
          >
            <Box sx={{ minWidth: 0 }}>
              <Box component="span" sx={learnClayLabel}>
                <Sparkles size={14} aria-hidden="true" />
                Welcome back, {session.user.name}
              </Box>
              <Typography
                component="h1"
                sx={{
                  mt: 2,
                  fontFamily: LEARN_DISPLAY_FONT,
                  fontSize: { xs: "2rem", sm: "2.5rem" },
                  fontWeight: 700,
                  lineHeight: 1.05,
                  letterSpacing: "-0.02em",
                  color: learnToken("ink"),
                  textWrap: "balance",
                }}
              >
                Your learning dashboard
              </Typography>
              <Typography
                component="p"
                sx={{
                  mt: 1.5,
                  maxWidth: 620,
                  fontSize: { xs: "0.95rem", sm: "1.025rem" },
                  lineHeight: 1.7,
                  color: learnToken("ink-soft"),
                }}
              >
                Pick up where you left off, or review a course you have already
                started.
              </Typography>
            </Box>
            {nextLesson ? (
              <ButtonLink
                href={`/workspace/${nextLesson.lesson.slug}`}
                size="lg"
                sx={learnClayButton({ compact: false })}
              >
                Continue learning
                <ArrowRight aria-hidden="true" />
              </ButtonLink>
            ) : null}
          </Box>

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
            {statCards.map((stat, index) => (
              <Card
                key={stat.label}
                sx={{
                  ...learnClaySurface(STAT_TONES[index] ?? "surface"),
                  borderRadius: "28px",
                }}
              >
                <CardContent
                  sx={{
                    position: "relative",
                    display: "flex",
                    alignItems: "flex-start",
                    justifyContent: "space-between",
                    gap: 2,
                    p: { xs: 2.5, lg: 3 },
                  }}
                >
                  <Box sx={{ minWidth: 0 }}>
                    <Typography
                      component="p"
                      sx={{
                        fontSize: "0.72rem",
                        fontWeight: 700,
                        textTransform: "uppercase",
                        letterSpacing: "0.12em",
                        color: learnToken("ink-soft"),
                      }}
                    >
                      {stat.label}
                    </Typography>
                    <Typography
                      component="p"
                      sx={{
                        mt: 1,
                        fontFamily: LEARN_DISPLAY_FONT,
                        fontSize: "1.85rem",
                        lineHeight: 1.1,
                        fontWeight: 700,
                        color: learnToken("ink"),
                      }}
                    >
                      {stat.value}
                    </Typography>
                    <Typography
                      component="p"
                      sx={{
                        mt: 1,
                        fontSize: "0.78rem",
                        lineHeight: 1.45,
                        color: learnToken("ink-soft"),
                      }}
                    >
                      {stat.hint}
                    </Typography>
                  </Box>
                  <Box aria-hidden="true" sx={learnIconTile}>
                    {stat.icon}
                  </Box>
                </CardContent>
              </Card>
            ))}
          </Box>

          {nextLesson ? (
            <Card
              sx={{
                ...learnClaySurface("peach"),
                overflow: "hidden",
                borderRadius: { xs: "28px", md: "34px" },
              }}
            >
              <Box
                aria-hidden="true"
                sx={{
                  position: "absolute",
                  top: -76,
                  right: -40,
                  width: 190,
                  height: 190,
                  borderRadius: "50%",
                  backgroundColor: learnMix("surface", 42),
                }}
              />
              <CardContent
                sx={{
                  position: "relative",
                  display: "flex",
                  flexWrap: "wrap",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: 2.5,
                  p: { xs: 3, md: 4 },
                }}
              >
                <Box sx={{ minWidth: 0 }}>
                  <Box component="span" sx={learnClayLabel}>
                    <Sparkles size={14} aria-hidden="true" />
                    Next up
                  </Box>
                  <Typography
                    component="h2"
                    sx={{
                      mt: 2,
                      fontFamily: LEARN_DISPLAY_FONT,
                      fontSize: { xs: "1.5rem", sm: "1.75rem" },
                      lineHeight: 1.15,
                      fontWeight: 700,
                      letterSpacing: "-0.01em",
                      color: learnToken("ink"),
                    }}
                  >
                    {nextLesson.lesson.title}
                  </Typography>
                  <Typography
                    component="p"
                    sx={{
                      mt: 0.75,
                      fontSize: "0.9rem",
                      color: learnToken("ink-soft"),
                    }}
                  >
                    {nextLesson.course.title} · {nextLesson.module.title}
                  </Typography>
                  <Box
                    sx={{
                      mt: 1.75,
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
                <ButtonLink
                  size="lg"
                  href={`/workspace/${nextLesson.lesson.slug}`}
                  sx={learnClayButton({ compact: false })}
                >
                  Start lesson
                  <ArrowRight aria-hidden="true" />
                </ButtonLink>
              </CardContent>
            </Card>
          ) : (
            <Card
              sx={{
                ...learnClaySurface("surface"),
                borderRadius: { xs: "28px", md: "34px" },
              }}
            >
              <CardContent
                sx={{
                  display: "flex",
                  flexWrap: "wrap",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: 2,
                  p: { xs: 3, md: 4 },
                }}
              >
                <Box>
                  <Typography
                    component="p"
                    sx={{
                      fontFamily: LEARN_DISPLAY_FONT,
                      fontSize: "1.25rem",
                      fontWeight: 700,
                      color: learnToken("ink"),
                    }}
                  >
                    {allComplete ? "All caught up" : "No published lessons yet"}
                  </Typography>
                  <Typography
                    component="p"
                    sx={{
                      mt: 0.75,
                      fontSize: "0.9rem",
                      lineHeight: 1.6,
                      color: learnToken("ink-soft"),
                    }}
                  >
                    {allComplete
                      ? "You have completed every lesson in the published curriculum. Revisit a course to keep practicing."
                      : "The curriculum is still being prepared. Check back soon."}
                  </Typography>
                </Box>
                {firstLesson ? (
                  <ButtonLink
                    variant="outline"
                    href={`/workspace/${firstLesson.lesson.slug}`}
                    sx={learnClayButton({ secondary: true })}
                  >
                    Review first lesson
                  </ButtonLink>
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
                sx={sectionHeadingSx}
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
                gap: { xs: 2.5, md: 3 },
                gridTemplateColumns: {
                  xs: "1fr",
                  md: "repeat(2, minmax(0, 1fr))",
                },
              }}
            >
              {courses.map((course, index) => {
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
                  <Card
                    key={course.id}
                    sx={{
                      ...learnClaySurface(
                        COURSE_TONES[index % COURSE_TONES.length] ?? "surface",
                      ),
                      borderRadius: "30px",
                    }}
                  >
                    <CardHeader sx={{ gap: 1.5, p: { xs: 2.75, lg: 3.25 }, pb: 2 }}>
                      <Box
                        sx={{
                          display: "flex",
                          flexWrap: "wrap",
                          alignItems: "flex-start",
                          justifyContent: "space-between",
                          gap: 1,
                        }}
                      >
                        <CardTitle
                          sx={{
                            fontFamily: LEARN_DISPLAY_FONT,
                            fontSize: "1.35rem",
                            lineHeight: 1.25,
                            fontWeight: 700,
                            color: learnToken("ink"),
                          }}
                        >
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
                        sx={{
                          fontSize: "0.9rem",
                          lineHeight: 1.65,
                          color: learnToken("ink-soft"),
                        }}
                      >
                        {course.description}
                      </Typography>
                    </CardHeader>
                    <CardContent
                      sx={{
                        display: "flex",
                        flexDirection: "column",
                        gap: 2,
                        px: { xs: 2.75, lg: 3.25 },
                        pb: { xs: 2.75, lg: 3.25 },
                      }}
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
                          sx={{ fontWeight: 700, color: learnToken("ink") }}
                        >
                          {completed} of {lessons.length} lessons
                        </Box>
                        <Box
                          component="span"
                          sx={{ fontWeight: 600, color: learnToken("ink-soft") }}
                        >
                          {percentage}%
                        </Box>
                      </Box>
                      <Box
                        sx={{
                          "& .MuiLinearProgress-root": {
                            height: 10,
                            borderRadius: "999px",
                            backgroundColor: learnMix("ink", 10),
                          },
                          "& .MuiLinearProgress-bar": {
                            borderRadius: "999px",
                            backgroundColor: learnToken("tangerine"),
                          },
                        }}
                      >
                        <Progress
                          value={percentage}
                          aria-label={`${course.title} progress`}
                        />
                      </Box>
                      <Box
                        sx={{
                          display: "flex",
                          flexWrap: "wrap",
                          alignItems: "center",
                          gap: 1.25,
                        }}
                      >
                        <ButtonLink
                          variant="outline"
                          href={`/courses/${course.slug}`}
                          sx={learnClayButton({ secondary: true })}
                        >
                          View course
                        </ButtonLink>
                        {courseNextLesson ? (
                          <ButtonLink
                            href={`/workspace/${courseNextLesson.slug}`}
                            sx={learnClayButton()}
                          >
                            {completed === 0
                              ? "Start course"
                              : completed === lessons.length
                                ? "Review course"
                                : "Continue course"}
                          </ButtonLink>
                        ) : null}
                      </Box>
                    </CardContent>
                  </Card>
                );
              })}
            </Box>

            {courses.length === 0 ? (
              <Box
                sx={{
                  ...learnClaySurface("surface"),
                  borderRadius: "28px",
                  px: 3,
                  py: 5,
                  textAlign: "center",
                }}
              >
                <Typography
                  component="p"
                  sx={{
                    fontWeight: 700,
                    color: learnToken("ink"),
                  }}
                >
                  No published courses yet
                </Typography>
                <Typography
                  component="p"
                  sx={{
                    mt: 0.5,
                    fontSize: "0.875rem",
                    color: learnToken("ink-soft"),
                  }}
                >
                  The curriculum is still being prepared. Check back soon.
                </Typography>
              </Box>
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
                sx={sectionHeadingSx}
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
                    <Badge
                      variant="secondary"
                      sx={{
                        height: "auto",
                        backgroundColor: learnToken("surface"),
                        color: learnToken("ink"),
                        border: `2px solid ${learnMix("outline", 85)}`,
                        fontWeight: 600,
                        boxShadow: [
                          `inset 2px 2px 5px ${learnMix("surface", 95)}`,
                          `inset -2px -2px 5px ${learnMix("tangerine-dark", 8)}`,
                          `4px 5px 0 ${learnMix("ink", 7)}`,
                        ].join(", "),
                        "& .MuiChip-label": { px: 1.5, py: 0.75 },
                      }}
                    >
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
                sx={{ fontSize: "0.9rem", color: learnToken("ink-soft") }}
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
              sx={sectionHeadingSx}
            >
              Recent submissions
            </Typography>
            {recentSubmissions.length > 0 ? (
              <Box
                component="ul"
                sx={{
                  ...learnClaySurface("surface"),
                  listStyle: "none",
                  margin: 0,
                  padding: 1,
                  overflow: "hidden",
                  borderRadius: "28px",
                  "& > li + li": {
                    borderTop: `1px solid ${learnMix("outline", 70)}`,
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
                        p: { xs: 2, sm: 2.5 },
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
                            <CheckCircle2 size={18} aria-label="Passed" />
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
                            <XCircle size={18} aria-label="Failed" />
                          </Box>
                        )}
                        <Box sx={{ minWidth: 0 }}>
                          <AppLink
                            href={`/workspace/${submission.lesson.slug}`}
                            color="inherit"
                            underline="hover"
                            sx={{
                              fontWeight: 700,
                              color: learnToken("ink"),
                              textUnderlineOffset: "4px",
                            }}
                          >
                            {submission.lesson.title}
                          </AppLink>
                          <Typography
                            component="p"
                            sx={{
                              mt: 0.25,
                              fontSize: "0.78rem",
                              color: learnToken("ink-soft"),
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
                      <ButtonLink
                        variant="outline"
                        href={`/workspace/${submission.lesson.slug}`}
                        sx={learnClayButton({ secondary: true })}
                      >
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
                      </ButtonLink>
                    </Box>
                  );
                })}
              </Box>
            ) : (
              <Box
                sx={{
                  ...learnClaySurface("surface"),
                  borderRadius: "28px",
                  px: 3,
                  py: 5,
                  textAlign: "center",
                }}
              >
                <Typography
                  component="p"
                  sx={{ fontWeight: 700, color: learnToken("ink") }}
                >
                  No attempts yet
                </Typography>
                <Typography
                  component="p"
                  sx={{
                    mt: 0.5,
                    mx: "auto",
                    maxWidth: "28rem",
                    fontSize: "0.875rem",
                    lineHeight: 1.5,
                    color: learnToken("ink-soft"),
                  }}
                >
                  Submit a coding solution to see your attempt here. Running
                  code does not create a submission.
                </Typography>
              </Box>
            )}
          </Box>
        </Box>
      </PageContainer>
    </Box>
  );
}
