import { notFound } from "next/navigation";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { ArrowLeft, ArrowRight, CheckCircle2, Circle } from "lucide-react";

import AppLink from "@/components/layout/app-link";
import { fredoka } from "@/components/landing/landing-font";
import {
  LEARN_DISPLAY_FONT,
  learnClayBadge,
  learnClayButton,
  learnClayLabel,
  learnClaySurface,
  learnFieldLabelSx,
  learnMix,
  learnSelectFieldSx,
  learnToken,
  type LearnClayTone,
} from "@/components/learn/learn-styles";
import { Badge } from "@/components/ui/badge";
import { Button, ButtonLink } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DifficultyBadge } from "@/components/ui/difficulty-badge";
import { LessonTypeBadge } from "@/components/ui/lesson-type-badge";
import { PageContainer } from "@/components/ui/page-container";
import { Progress } from "@/components/ui/progress";
import { Select } from "@/components/ui/select";
import { requireCurrentSession } from "@/lib/get-current-session";
import { getCourseBySlug } from "@/features/curriculum/queries/get-course-by-slug";
import { filterChallenges } from "@/features/curriculum/queries/filter-challenges";

export const instant = false;

export const metadata = {
  title: "Course",
};

const MODULE_TONES: readonly LearnClayTone[] = [
  "peach",
  "butter",
  "mint",
  "sky",
  "coral",
];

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
    <Box
      className={fredoka.variable}
      sx={{
        position: "relative",
        overflow: "hidden",
        backgroundColor: learnToken("canvas"),
        color: learnToken("ink"),
        backgroundImage: [
          `radial-gradient(circle at 94% 2%, ${learnMix("mint", 18)} 0, transparent 26%)`,
          `radial-gradient(circle at 2% 38%, ${learnMix("coral", 18)} 0, transparent 22%)`,
          `radial-gradient(circle at 94% 88%, ${learnMix("butter", 22)} 0, transparent 26%)`,
        ].join(", "),
      }}
    >
      <Box
        aria-hidden="true"
        sx={{
          position: "absolute",
          top: { xs: -120, sm: -80, md: 24 },
          right: { xs: -130, sm: -100, md: -120 },
          width: { xs: 250, md: 320 },
          height: { xs: 250, md: 320 },
          borderRadius: "46% 54% 63% 37% / 42% 48% 52% 58%",
          backgroundColor: learnMix("mint", 24),
          transform: "rotate(-10deg)",
        }}
      />
      <Box
        aria-hidden="true"
        sx={{
          position: "absolute",
          top: { xs: 200, sm: 150, md: 90 },
          left: { xs: -90, md: -72 },
          width: { xs: 160, md: 210 },
          height: { xs: 160, md: 210 },
          borderRadius: "50%",
          backgroundColor: learnMix("coral", 18),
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
              <Box component="nav" aria-label="Breadcrumb">
                <Box
                  component="ol"
                  sx={{
                    ...learnClayLabel,
                    gap: 0.75,
                    m: 0,
                    listStyle: "none",
                  }}
                >
                  <Box component="li" sx={{ display: "inline-flex" }}>
                    <AppLink
                      href="/courses"
                      color="inherit"
                      underline="hover"
                      sx={{ textUnderlineOffset: "3px" }}
                    >
                      Courses
                    </AppLink>
                  </Box>
                  <Box
                    component="li"
                    aria-hidden="true"
                    sx={{ display: "inline-flex", opacity: 0.6 }}
                  >
                    /
                  </Box>
                  <Box
                    component="li"
                    aria-current="page"
                    sx={{ display: "inline-flex", minWidth: 0 }}
                  >
                    {course.title}
                  </Box>
                </Box>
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
                {course.title}
              </Typography>
              <Typography
                component="p"
                sx={{
                  mt: 1.5,
                  maxWidth: 640,
                  fontSize: { xs: "0.95rem", sm: "1.025rem" },
                  lineHeight: 1.7,
                  color: learnToken("ink-soft"),
                }}
              >
                {course.description}
              </Typography>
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
                href="/courses"
                variant="outline"
                sx={learnClayButton({ secondary: true })}
              >
                <ArrowLeft aria-hidden="true" />
                All courses
              </ButtonLink>
              {nextLesson ? (
                <ButtonLink
                  href={`/workspace/${nextLesson.lesson.slug}`}
                  sx={learnClayButton()}
                >
                  {completed === 0 ? "Start course" : "Continue course"}
                  <ArrowRight aria-hidden="true" />
                </ButtonLink>
              ) : null}
            </Box>
          </Box>

          <Box
            sx={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              gap: 1.25,
            }}
          >
            <DifficultyBadge difficulty={course.difficulty} />
            <Badge variant="outline" sx={learnClayBadge}>
              {lessons.length} lessons
            </Badge>
            <Badge variant="outline" sx={learnClayBadge}>
              {totalMinutes} min
            </Badge>
            <Badge variant="secondary" sx={learnClayBadge}>
              {course.modules.length} modules
            </Badge>
          </Box>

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
                flexDirection: "column",
                gap: 1.75,
                p: { xs: 3, md: 4 },
              }}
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
                    fontSize: "0.95rem",
                    fontWeight: 700,
                    color: learnToken("ink"),
                  }}
                >
                  {completed} of {lessons.length} lessons complete
                </Typography>
                <Box
                  component="span"
                  sx={{
                    fontFamily: LEARN_DISPLAY_FONT,
                    fontSize: "1.15rem",
                    fontWeight: 700,
                    color: learnToken("tangerine-dark"),
                  }}
                >
                  {percentage}%
                </Box>
              </Box>
              <Box
                sx={{
                  "& .MuiLinearProgress-root": {
                    height: 12,
                    borderRadius: "999px",
                    backgroundColor: learnMix("surface", 70),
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
              {nextLesson ? (
                <Typography
                  component="p"
                  sx={{
                    fontSize: "0.9rem",
                    color: learnToken("ink-soft"),
                  }}
                >
                  Next:{" "}
                  <Box
                    component="span"
                    sx={{ fontWeight: 700, color: learnToken("ink") }}
                  >
                    {nextLesson.lesson.title}
                  </Box>
                </Typography>
              ) : (
                <Typography
                  component="p"
                  sx={{
                    fontSize: "0.9rem",
                    fontWeight: 700,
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
              ...learnClaySurface("surface"),
              display: "flex",
              flexWrap: "wrap",
              alignItems: "flex-end",
              gap: 1.75,
              borderRadius: { xs: "26px", md: "30px" },
              p: { xs: 2.5, md: 3 },
            }}
          >
            <Box>
              <Typography
                component="label"
                htmlFor="challenge-difficulty"
                sx={learnFieldLabelSx}
              >
                Challenge difficulty
              </Typography>
              <Box sx={{ width: 192 }}>
                <Select
                  id="challenge-difficulty"
                  name="difficulty"
                  defaultValue={difficultyFilter}
                  sx={learnSelectFieldSx}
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
                sx={learnFieldLabelSx}
              >
                Challenge status
              </Typography>
              <Box sx={{ width: 192 }}>
                <Select
                  id="challenge-status"
                  name="status"
                  defaultValue={statusFilter}
                  sx={learnSelectFieldSx}
                >
                  <option value="">All statuses</option>
                  <option value="NOT_STARTED">Not started</option>
                  <option value="IN_PROGRESS">In progress</option>
                  <option value="COMPLETED">Completed</option>
                </Select>
              </Box>
            </Box>
            <Button type="submit" sx={learnClayButton()}>
              Apply filters
            </Button>
            {difficultyFilter || statusFilter ? (
              <ButtonLink
                href={`/courses/${course.slug}`}
                variant="outline"
                sx={learnClayButton({ secondary: true })}
              >
                Clear
              </ButtonLink>
            ) : null}
          </Box>

          <Box
            component="section"
            aria-labelledby="course-modules"
            sx={{ display: "flex", flexDirection: "column", gap: 2.5 }}
          >
            <Typography
              id="course-modules"
              component="h2"
              sx={{
                fontFamily: LEARN_DISPLAY_FONT,
                fontSize: "1.5rem",
                lineHeight: 1.2,
                fontWeight: 700,
                letterSpacing: "-0.01em",
                color: learnToken("ink"),
              }}
            >
              Course outline
            </Typography>
            {course.modules.length === 0 ? (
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
                  No modules yet
                </Typography>
                <Typography
                  component="p"
                  sx={{
                    mt: 0.5,
                    fontSize: "0.875rem",
                    color: learnToken("ink-soft"),
                  }}
                >
                  This course is still being prepared.
                </Typography>
              </Box>
            ) : filteredModules.length === 0 ? (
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
                  No challenges match these filters
                </Typography>
                <Typography
                  component="p"
                  sx={{
                    mt: 0.5,
                    fontSize: "0.875rem",
                    color: learnToken("ink-soft"),
                  }}
                >
                  Clear the filters or choose a different difficulty or status.
                </Typography>
              </Box>
            ) : (
              filteredModules.map((module, index) => (
                <Card
                  key={module.id}
                  sx={{
                    ...learnClaySurface(
                      MODULE_TONES[index % MODULE_TONES.length] ?? "surface",
                    ),
                    borderRadius: "30px",
                  }}
                >
                  <CardHeader
                    sx={{ gap: 1, p: { xs: 2.5, md: 3 }, pb: 1.75 }}
                  >
                    <CardTitle
                      sx={{
                        fontFamily: LEARN_DISPLAY_FONT,
                        fontSize: "1.2rem",
                        lineHeight: 1.3,
                        fontWeight: 700,
                        color: learnToken("ink"),
                      }}
                    >
                      {module.title}
                    </CardTitle>
                    {module.description ? (
                      <Typography
                        component="p"
                        sx={{
                          fontSize: "0.9rem",
                          lineHeight: 1.6,
                          color: learnToken("ink-soft"),
                        }}
                      >
                        {module.description}
                      </Typography>
                    ) : null}
                  </CardHeader>
                  <CardContent
                    sx={{ px: { xs: 2.5, md: 3 }, pb: { xs: 2.5, md: 3 } }}
                  >
                    {module.lessons.length === 0 ? (
                      <Typography
                        component="p"
                        sx={{
                          fontSize: "0.875rem",
                          color: learnToken("ink-soft"),
                        }}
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
                          borderRadius: "18px",
                          backgroundColor: learnToken("surface"),
                          border: `2px solid ${learnMix("surface", 82)}`,
                          boxShadow: `inset 2px 2px 5px ${learnMix("surface", 90)}`,
                          "& > li + li": {
                            borderTop: `1px solid ${learnMix("outline", 70)}`,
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
                                  px: { xs: 1.5, sm: 2 },
                                  py: 1.5,
                                  fontSize: "0.875rem",
                                  color: "inherit",
                                  transition: "background-color 150ms",
                                  "&:hover": {
                                    backgroundColor: learnMix("butter", 20),
                                  },
                                  "&:focus-visible": {
                                    outline: `2px solid ${learnToken("tangerine-dark")}`,
                                    outlineOffset: -2,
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
                                        color: learnToken("ink-soft"),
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
                                      color: learnToken("ink-soft"),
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
                                      fontWeight: 600,
                                      color: learnToken("ink"),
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
                                      color: learnToken("ink-soft"),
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
    </Box>
  );
}
