import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { BookOpen, Search } from "lucide-react";

import AppLink from "@/components/layout/app-link";
import { fredoka } from "@/components/landing/landing-font";
import {
  LEARN_DISPLAY_FONT,
  learnClayButton,
  learnClayLabel,
  learnClaySurface,
  learnFieldLabelSx,
  learnFieldSx,
  learnMix,
  learnSelectFieldSx,
  learnToken,
  type LearnClayTone,
} from "@/components/learn/learn-styles";
import { Button, ButtonLink } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DifficultyBadge } from "@/components/ui/difficulty-badge";
import { Input } from "@/components/ui/input";
import { PageContainer } from "@/components/ui/page-container";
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

const COURSE_TONES: readonly LearnClayTone[] = [
  "peach",
  "butter",
  "mint",
  "sky",
  "coral",
];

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
    <Box
      className={fredoka.variable}
      sx={{
        position: "relative",
        overflow: "hidden",
        backgroundColor: learnToken("canvas"),
        color: learnToken("ink"),
        backgroundImage: [
          `radial-gradient(circle at 92% 2%, ${learnMix("sky", 18)} 0, transparent 26%)`,
          `radial-gradient(circle at 2% 42%, ${learnMix("butter", 22)} 0, transparent 22%)`,
          `radial-gradient(circle at 92% 84%, ${learnMix("coral", 20)} 0, transparent 26%)`,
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
          backgroundColor: learnMix("coral", 22),
          transform: "rotate(12deg)",
        }}
      />
      <Box
        aria-hidden="true"
        sx={{
          position: "absolute",
          top: { xs: 220, sm: 160, md: 96 },
          left: { xs: -90, md: -72 },
          width: { xs: 160, md: 210 },
          height: { xs: 160, md: 210 },
          borderRadius: "50%",
          backgroundColor: learnMix("butter", 24),
        }}
      />

      <PageContainer
        size="wide"
        sx={{ position: "relative", py: { xs: 4, md: 5 } }}
      >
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
                <BookOpen size={14} aria-hidden="true" />
                Curriculum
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
                Course catalog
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
                Search published Rust courses and filter by difficulty. Open a
                course to see its full lesson outline.
              </Typography>
            </Box>
            <ButtonLink
              href="/paths"
              variant="outline"
              sx={learnClayButton({ secondary: true })}
            >
              Browse learning paths
            </ButtonLink>
          </Box>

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
            <Box sx={{ minWidth: 224, flex: 1 }}>
              <Typography
                component="label"
                htmlFor="course-search"
                sx={learnFieldLabelSx}
              >
                Search
              </Typography>
              <Box sx={{ position: "relative" }}>
                <Box
                  component="span"
                  sx={{
                    pointerEvents: "none",
                    position: "absolute",
                    left: 16,
                    top: "50%",
                    transform: "translateY(-50%)",
                    display: "inline-flex",
                    color: learnToken("ink-soft"),
                  }}
                >
                  <Search size={16} aria-hidden="true" />
                </Box>
                <Input
                  id="course-search"
                  name="q"
                  defaultValue={query}
                  placeholder="Course or lesson title"
                  sx={{ ...learnFieldSx, "& input": { pl: "40px" } }}
                />
              </Box>
            </Box>
            <Box>
              <Typography
                component="label"
                htmlFor="course-difficulty"
                sx={learnFieldLabelSx}
              >
                Difficulty
              </Typography>
              <Box sx={{ width: 192 }}>
                <Select
                  id="course-difficulty"
                  name="difficulty"
                  defaultValue={difficulty}
                  sx={learnSelectFieldSx}
                >
                  <option value="">All levels</option>
                  <option value="BEGINNER">Beginner</option>
                  <option value="INTERMEDIATE">Intermediate</option>
                  <option value="ADVANCED">Advanced</option>
                </Select>
              </Box>
            </Box>
            <Button type="submit" sx={learnClayButton()}>
              Search
            </Button>
            {query || difficulty ? (
              <ButtonLink
                href="/courses"
                variant="outline"
                sx={learnClayButton({ secondary: true })}
              >
                Clear
              </ButtonLink>
            ) : null}
          </Box>

          <Box
            component="section"
            aria-label="Courses"
            sx={{
              display: "grid",
              gap: { xs: 2.5, md: 3 },
              gridTemplateColumns: {
                xs: "1fr",
                lg: "repeat(2, minmax(0, 1fr))",
              },
            }}
          >
            {courses.map((course, index) => (
              <Card
                key={course.id}
                sx={{
                  ...learnClaySurface(
                    COURSE_TONES[index % COURSE_TONES.length] ?? "surface",
                  ),
                  borderRadius: "30px",
                }}
              >
                <CardHeader
                  sx={{ gap: 1.5, p: { xs: 2.75, lg: 3.25 }, pb: 2 }}
                >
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
                  <Typography
                    component="p"
                    sx={{
                      fontSize: "0.78rem",
                      fontWeight: 600,
                      color: learnToken("ink-soft"),
                    }}
                  >
                    {course.lessonCount} lessons · {course.totalMinutes} min ·{" "}
                    {course.completedLessons}/{course.lessonCount} complete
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
                      value={course.percentage}
                      aria-label={`${course.title} progress`}
                    />
                  </Box>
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
                      sx={{
                        fontSize: "0.875rem",
                        fontWeight: 600,
                        color: learnToken("ink-soft"),
                      }}
                    >
                      {course.percentage}% complete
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
                      {course.nextLesson ? (
                        <ButtonLink
                          href={`/workspace/${course.nextLesson.slug}`}
                          sx={learnClayButton()}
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
                  fontFamily: LEARN_DISPLAY_FONT,
                  fontSize: "1.25rem",
                  fontWeight: 700,
                  color: learnToken("ink"),
                }}
              >
                No courses match your search
              </Typography>
              <Typography
                component="p"
                sx={{
                  mt: 0.75,
                  mx: "auto",
                  maxWidth: "28rem",
                  fontSize: "0.9rem",
                  lineHeight: 1.6,
                  color: learnToken("ink-soft"),
                }}
              >
                {query || difficulty
                  ? "Try a different keyword or clear the difficulty filter."
                  : "No published courses are available yet."}
              </Typography>
              {query || difficulty ? (
                <Box
                  sx={{
                    mt: 2.5,
                    display: "flex",
                    justifyContent: "center",
                  }}
                >
                  <ButtonLink
                    href="/courses"
                    variant="outline"
                    sx={learnClayButton({ secondary: true })}
                  >
                    Clear filters
                  </ButtonLink>
                </Box>
              ) : null}
            </Box>
          ) : null}
        </Box>
      </PageContainer>
    </Box>
  );
}
