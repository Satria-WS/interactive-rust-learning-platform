import Link from "next/link";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PageHeader } from "@/components/ui/page-header";
import { Progress } from "@/components/ui/progress";
import { requireCurrentSession } from "@/lib/get-current-session";
import { getUtcDay, millisecondsPerDay } from "@/lib/streak";
import { getCoursesWithProgress } from "@/features/curriculum/queries/get-courses-with-progress";
import { getAchievementCatalog } from "@/features/progress/queries/get-achievement-catalog";
import { getUserStats } from "@/features/progress/queries/get-user-stats";
import { AchievementBadge } from "@/components/gamification/achievement-badge";

export const instant = false;

export const metadata = {
  title: "Profile",
};

const CALENDAR_DAYS = 30;

function calendarCellColor(xpEarned: number): string {
  if (xpEarned <= 0) return "grey.100";
  if (xpEarned < 25) return "auth.accentSoft";
  if (xpEarned < 60) return "auth.accent";
  return "primary.main";
}

export default async function ProfilePage() {
  const session = await requireCurrentSession();

  const [stats, courses, achievementCatalog] = await Promise.all([
    getUserStats(session.user.id),
    getCoursesWithProgress(session.user.id),
    getAchievementCatalog(session.user.id),
  ]);

  const xpByDay = new Map(
    stats.activityCalendar.map((activity) => [
      getUtcDay(activity.date),
      activity.xpEarned,
    ]),
  );
  const today = getUtcDay(new Date());
  const calendarDays = Array.from({ length: CALENDAR_DAYS }, (_, index) => {
    const day = today - (CALENDAR_DAYS - 1 - index);
    return {
      day,
      date: new Date(day * millisecondsPerDay),
      xpEarned: xpByDay.get(day) ?? 0,
    };
  });
  // Pad the first column so each column reads top-to-bottom as one week
  // (Sunday at the top), like a contribution graph.
  const leadingBlanks = calendarDays[0].date.getUTCDay();
  const calendarCells: Array<(typeof calendarDays)[number] | null> = [
    ...Array.from({ length: leadingBlanks }, () => null),
    ...calendarDays,
  ];

  return (
    <Box
      sx={{
        mx: "auto",
        width: "100%",
        maxWidth: "56rem",
        display: "flex",
        flexDirection: "column",
        gap: 4,
        px: { xs: 2, sm: 3 },
        py: 4,
      }}
    >
      <PageHeader
        title={session.user.name}
        description={session.user.email}
        actions={
          <Button asChild variant="outline">
            <Link href="/settings">Settings</Link>
          </Button>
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
        <Card>
          <CardHeader>
            <CardTitle
              sx={{
                fontSize: "1rem",
                lineHeight: "1.5rem",
                fontWeight: 500,
                color: "text.secondary",
              }}
            >
              Level
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Box
              sx={{
                display: "flex",
                alignItems: "baseline",
                gap: 1.5,
              }}
            >
              <Typography
                component="p"
                sx={{ fontSize: "1.5rem", lineHeight: "2rem", fontWeight: 700 }}
              >
                {stats.levelProgress.level}
              </Typography>
              <Box
                component="span"
                sx={{ fontSize: "0.875rem", color: "text.secondary" }}
              >
                {stats.levelProgress.xpIntoLevel} /{" "}
                {stats.levelProgress.xpForNextLevel} XP
              </Box>
            </Box>
            <Box sx={{ mt: 1.5 }}>
              <Progress value={stats.levelProgress.progressPercentage} />
            </Box>
            <Typography
              component="p"
              sx={{ mt: 1, fontSize: "0.75rem", color: "text.secondary" }}
            >
              {stats.levelProgress.xpToNextLevel} XP to level{" "}
              {stats.levelProgress.level + 1}
            </Typography>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle
              sx={{
                fontSize: "1rem",
                lineHeight: "1.5rem",
                fontWeight: 500,
                color: "text.secondary",
              }}
            >
              XP
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Typography
              component="p"
              sx={{ fontSize: "1.5rem", lineHeight: "2rem", fontWeight: 700 }}
            >
              {stats.totalXp}
            </Typography>
            <Typography
              component="p"
              sx={{ mt: 1, fontSize: "0.75rem", color: "text.secondary" }}
            >
              +{stats.xpEarnedLast30Days} in the last 30 days
            </Typography>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle
              sx={{
                fontSize: "1rem",
                lineHeight: "1.5rem",
                fontWeight: 500,
                color: "text.secondary",
              }}
            >
              Streak
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Box
              sx={{
                display: "flex",
                alignItems: "baseline",
                gap: 1,
              }}
            >
              <Typography
                component="p"
                sx={{ fontSize: "1.5rem", lineHeight: "2rem", fontWeight: 700 }}
              >
                {stats.currentStreak}
              </Typography>
              <Box
                component="span"
                sx={{ fontSize: "0.875rem", color: "text.secondary" }}
              >
                days
              </Box>
            </Box>
            <Typography
              component="p"
              sx={{ mt: 1, fontSize: "0.75rem", color: "text.secondary" }}
            >
              Best run: {stats.longestStreak} days
            </Typography>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle
              sx={{
                fontSize: "1rem",
                lineHeight: "1.5rem",
                fontWeight: 500,
                color: "text.secondary",
              }}
            >
              Badges
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 1.5,
              }}
            >
              <Typography
                component="p"
                sx={{ fontSize: "1.5rem", lineHeight: "2rem", fontWeight: 700 }}
              >
                {stats.unlockedAchievementCount}
              </Typography>
              {stats.achievements.length > 0 && (
                <Box
                  sx={{
                    display: "flex",
                    flexWrap: "wrap",
                    gap: 0.5,
                    fontSize: "0.875rem",
                  }}
                >
                  {stats.achievements.map((achievement) => (
                    <Box
                      component="span"
                      key={achievement.slug}
                      title={achievement.description}
                    >
                      {achievement.icon}
                    </Box>
                  ))}
                </Box>
              )}
            </Box>
          </CardContent>
        </Card>
      </Box>

      <Box
        component="section"
        aria-labelledby="profile-activity"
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
            id="profile-activity"
            component="h2"
            sx={{
              fontSize: "1.25rem",
              lineHeight: "1.75rem",
              fontWeight: 700,
            }}
          >
            Last 30 days
          </Typography>
          <Box
            component="span"
            sx={{ fontSize: "0.875rem", color: "text.secondary" }}
          >
            XP earned per day
          </Box>
        </Box>
        <Card>
          <CardContent sx={{ pt: 3 }}>
            <Box
              sx={{
                display: "grid",
                gridAutoFlow: "column",
                gridTemplateRows: "repeat(7, 24px)",
                gap: 0.75,
              }}
            >
              {calendarCells.map((entry, index) =>
                entry ? (
                  <Box
                    component="span"
                    key={entry.day}
                    role="img"
                    tabIndex={0}
                    aria-label={`${entry.date.toISOString().slice(0, 10)}: ${entry.xpEarned} XP earned`}
                    title={`${entry.date.toISOString().slice(0, 10)} · ${entry.xpEarned} XP`}
                    sx={{
                      height: 24,
                      width: 24,
                      borderRadius: "4px",
                      backgroundColor: calendarCellColor(entry.xpEarned),
                      "&:focus-visible": {
                        outline: "2px solid",
                        outlineColor: "primary.main",
                        outlineOffset: 2,
                      },
                    }}
                  />
                ) : (
                  <Box
                    component="span"
                    key={`blank-${index}`}
                    sx={{ height: 24, width: 24 }}
                    aria-hidden
                  />
                ),
              )}
            </Box>
            <Box
              sx={{
                mt: 2,
                display: "flex",
                alignItems: "center",
                gap: 1,
                fontSize: "0.75rem",
                color: "text.secondary",
              }}
            >
              <Box component="span">Less</Box>
              <Box
                component="span"
                sx={{
                  height: 12,
                  width: 12,
                  borderRadius: "4px",
                  backgroundColor: "grey.100",
                }}
              />
              <Box
                component="span"
                sx={{
                  height: 12,
                  width: 12,
                  borderRadius: "4px",
                  backgroundColor: "auth.accentSoft",
                }}
              />
              <Box
                component="span"
                sx={{
                  height: 12,
                  width: 12,
                  borderRadius: "4px",
                  backgroundColor: "auth.accent",
                }}
              />
              <Box
                component="span"
                sx={{
                  height: 12,
                  width: 12,
                  borderRadius: "4px",
                  backgroundColor: "primary.main",
                }}
              />
              <Box component="span">More</Box>
            </Box>
          </CardContent>
        </Card>
      </Box>

      <Box
        component="section"
        id="achievements"
        aria-labelledby="profile-badges"
        sx={{ display: "flex", flexDirection: "column", gap: 2 }}
      >
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <Typography
            id="profile-badges"
            component="h2"
            sx={{
              fontSize: "1.25rem",
              lineHeight: "1.75rem",
              fontWeight: 700,
            }}
          >
            Achievements
          </Typography>
          <Badge
            variant={stats.unlockedAchievementCount > 0 ? "default" : "secondary"}
          >
            {stats.unlockedAchievementCount} unlocked
          </Badge>
        </Box>
        {stats.achievements.length > 0 ? (
          <Box
            sx={{
              display: "grid",
              gap: 2,
              gridTemplateColumns: {
                xs: "1fr",
                md: "repeat(2, minmax(0, 1fr))",
                lg: "repeat(3, minmax(0, 1fr))",
              },
            }}
          >
            {stats.achievements.map((achievement) => (
              <AchievementBadge
                key={achievement.slug}
                slug={achievement.slug}
                title={achievement.title}
                icon={achievement.icon}
                description={achievement.description}
                xp={achievement.xpReward}
              />
            ))}
          </Box>
        ) : (
          <Card>
            <CardContent sx={{ pt: 3 }}>
              <Typography
                component="p"
                sx={{ fontSize: "0.875rem", color: "text.secondary" }}
              >
                No achievements unlocked yet.
              </Typography>
              <Typography
                component="p"
                sx={{ mt: 0.5, fontSize: "0.875rem", color: "text.secondary" }}
              >
                Keep learning to earn badges!
              </Typography>
            </CardContent>
          </Card>
        )}
      </Box>

      <Box
        component="section"
        aria-labelledby="achievement-catalog"
        sx={{ display: "flex", flexDirection: "column", gap: 2 }}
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
            id="achievement-catalog"
            component="h2"
            sx={{
              fontSize: "1.25rem",
              lineHeight: "1.75rem",
              fontWeight: 700,
            }}
          >
            Badge catalog
          </Typography>
          <Box
            component="span"
            sx={{ fontSize: "0.875rem", color: "text.secondary" }}
          >
            {achievementCatalog.filter((entry) => entry.unlockedAt).length} of{" "}
            {achievementCatalog.length} unlocked
          </Box>
        </Box>
        {achievementCatalog.length === 0 ? (
          <Typography
            component="p"
            sx={{ fontSize: "0.875rem", color: "text.secondary" }}
          >
            No achievements are defined yet.
          </Typography>
        ) : (
          <Box
            sx={{
              display: "grid",
              gap: 2,
              gridTemplateColumns: {
                xs: "1fr",
                md: "repeat(2, minmax(0, 1fr))",
                lg: "repeat(3, minmax(0, 1fr))",
              },
            }}
          >
            {achievementCatalog.map((achievement) =>
              achievement.unlockedAt ? (
                <AchievementBadge
                  key={achievement.slug}
                  slug={achievement.slug}
                  title={achievement.title}
                  icon={achievement.icon}
                  description={achievement.description}
                  xp={achievement.xpReward}
                />
              ) : (
                <Card key={achievement.slug} sx={{ opacity: 0.7 }}>
                  <CardContent
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      gap: 1.5,
                      pt: 3,
                    }}
                  >
                    <Box
                      component="span"
                      sx={{ fontSize: "1.5rem", filter: "grayscale(1)" }}
                      aria-hidden="true"
                    >
                      {achievement.icon}
                    </Box>
                    <Box sx={{ minWidth: 0 }}>
                      <Typography
                        component="p"
                        sx={{
                          fontSize: "0.875rem",
                          fontWeight: 600,
                          color: "text.primary",
                        }}
                      >
                        {achievement.title}
                      </Typography>
                      <Typography
                        component="p"
                        sx={{
                          mt: 0.5,
                          fontSize: "0.75rem",
                          color: "text.secondary",
                        }}
                      >
                        {achievement.description}
                      </Typography>
                      <Typography
                        component="p"
                        sx={{
                          mt: 0.5,
                          fontSize: "0.75rem",
                          fontWeight: 500,
                          color: "warning.main",
                        }}
                      >
                        Locked · +{achievement.xpReward} XP
                      </Typography>
                    </Box>
                  </CardContent>
                </Card>
              ),
            )}
          </Box>
        )}
      </Box>

      <Box
        component="section"
        aria-labelledby="profile-courses"
        sx={{ display: "flex", flexDirection: "column", gap: 2 }}
      >
        <Typography
          id="profile-courses"
          component="h2"
          sx={{
            fontSize: "1.25rem",
            lineHeight: "1.75rem",
            fontWeight: 700,
          }}
        >
          Course progress
        </Typography>
        {courses.map((course) => {
          const lessons = course.modules.flatMap((module) => module.lessons);
          const completed = lessons.filter(
            (lesson) => lesson.lessonProgress[0]?.status === "COMPLETED",
          ).length;
          const percentage = lessons.length
            ? Math.round((completed / lessons.length) * 100)
            : 0;
          return (
            <Card key={course.id}>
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
                  <Box>
                    <Typography component="p" sx={{ fontWeight: 600 }}>
                      {course.title}
                    </Typography>
                    <Typography
                      component="p"
                      sx={{ fontSize: "0.875rem", color: "text.secondary" }}
                    >
                      {completed} of {lessons.length} lessons complete
                    </Typography>
                  </Box>
                  <Badge variant={percentage === 100 ? "default" : "secondary"}>
                    {percentage}%
                  </Badge>
                </Box>
                <Progress value={percentage} />
              </CardContent>
            </Card>
          );
        })}
        {courses.length === 0 && (
          <Typography
            component="p"
            sx={{ fontSize: "0.875rem", color: "text.secondary" }}
          >
            No published courses yet.
          </Typography>
        )}
      </Box>
    </Box>
  );
}
