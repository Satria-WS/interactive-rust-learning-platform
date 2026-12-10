import Link from "next/link";
import { headers } from "next/headers";
import { notFound } from "next/navigation";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PageHeader } from "@/components/ui/page-header";
import { Progress } from "@/components/ui/progress";
import { auth } from "@/lib/auth";
import { getUtcDay, millisecondsPerDay } from "@/lib/streak";
import { getCoursesWithProgress } from "@/features/curriculum/queries/get-courses-with-progress";
import { getAchievementCatalog } from "@/features/progress/queries/get-achievement-catalog";
import { getUserStats } from "@/features/progress/queries/get-user-stats";
import { getRecentSubmissions } from "@/features/progress/queries/get-recent-submissions";
import { AchievementBadge } from "@/components/gamification/achievement-badge";

export const instant = false;

export const metadata = {
  title: "Profile",
};

const CALENDAR_DAYS = 30;

function calendarCellClass(xpEarned: number): string {
  if (xpEarned <= 0) return "bg-zinc-100";
  if (xpEarned < 25) return "bg-orange-200";
  if (xpEarned < 60) return "bg-orange-400";
  return "bg-orange-600";
}

export default async function ProfilePage() {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) notFound();

  const [stats, courses, submissions, achievementCatalog] = await Promise.all([
    getUserStats(session.user.id),
    getCoursesWithProgress(session.user.id),
    getRecentSubmissions(session.user.id, 5),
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
    <div className="mx-auto w-full max-w-4xl space-y-8 px-4 py-8 sm:px-6">
      <PageHeader
        title={session.user.name}
        description={session.user.email}
        actions={
          <Button asChild variant="outline">
            <Link href="/settings">Settings</Link>
          </Button>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader>
            <CardTitle className="text-base font-medium text-zinc-600">Level</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-baseline gap-3">
              <p className="text-2xl font-bold">{stats.levelProgress.level}</p>
              <span className="text-sm text-zinc-500">
                {stats.levelProgress.xpIntoLevel} / {stats.levelProgress.xpForNextLevel} XP
              </span>
            </div>
            <Progress value={stats.levelProgress.progressPercentage} className="mt-3" />
            <p className="mt-2 text-xs text-zinc-500">
              {stats.levelProgress.xpToNextLevel} XP to level{" "}
              {stats.levelProgress.level + 1}
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="text-base font-medium text-zinc-600">XP</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">{stats.totalXp}</p>
            <p className="mt-2 text-xs text-zinc-500">
              +{stats.xpEarnedLast30Days} in the last 30 days
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="text-base font-medium text-zinc-600">Streak</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-baseline gap-2">
              <p className="text-2xl font-bold">{stats.currentStreak}</p>
              <span className="text-sm text-zinc-600">days</span>
            </div>
            <p className="mt-2 text-xs text-zinc-500">
              Best run: {stats.longestStreak} days
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="text-base font-medium text-zinc-600">Badges</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-3">
              <p className="text-2xl font-bold">{stats.unlockedAchievementCount}</p>
              {stats.achievements.length > 0 && (
                <div className="flex flex-wrap gap-1 text-sm">
                  {stats.achievements.map((achievement) => (
                    <span key={achievement.slug} title={achievement.description}>
                      {achievement.icon}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      <section className="space-y-3" aria-labelledby="profile-activity">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 id="profile-activity" className="text-xl font-bold">
            Last 30 days
          </h2>
          <span className="text-sm text-zinc-500">XP earned per day</span>
        </div>
        <Card>
          <CardContent className="pt-6">
            <div className="grid grid-flow-col grid-rows-7 gap-1.5">
              {calendarCells.map((entry, index) =>
                entry ? (
                  <span
                    key={entry.day}
                    role="img"
                    tabIndex={0}
                    aria-label={`${entry.date.toISOString().slice(0, 10)}: ${entry.xpEarned} XP earned`}
                    title={`${entry.date.toISOString().slice(0, 10)} · ${entry.xpEarned} XP`}
                    className={`h-6 w-6 rounded-sm ${calendarCellClass(entry.xpEarned)} focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring`}
                  />
                ) : (
                  <span key={`blank-${index}`} className="h-6 w-6" aria-hidden />
                ),
              )}
            </div>
            <div className="mt-4 flex items-center gap-2 text-xs text-zinc-500">
              <span>Less</span>
              <span className="h-3 w-3 rounded-sm bg-zinc-100" />
              <span className="h-3 w-3 rounded-sm bg-orange-200" />
              <span className="h-3 w-3 rounded-sm bg-orange-400" />
              <span className="h-3 w-3 rounded-sm bg-orange-600" />
              <span>More</span>
            </div>
          </CardContent>
        </Card>
      </section>

      <section id="achievements" className="space-y-4" aria-labelledby="profile-badges">
        <div className="flex items-center justify-between">
          <h2 id="profile-badges" className="text-xl font-bold">Achievements</h2>
          <Badge variant={stats.unlockedAchievementCount > 0 ? "default" : "secondary"}>
            {stats.unlockedAchievementCount} unlocked
          </Badge>
        </div>
        {stats.achievements.length > 0 ? (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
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
          </div>
        ) : (
          <Card>
            <CardContent className="pt-6">
              <p className="text-sm text-zinc-600">No achievements unlocked yet.</p>
              <p className="mt-1 text-sm text-zinc-500">Keep learning to earn badges!</p>
            </CardContent>
          </Card>
        )}
      </section>

      <section className="space-y-4" aria-labelledby="achievement-catalog">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 id="achievement-catalog" className="text-xl font-bold">
            Badge catalog
          </h2>
          <span className="text-sm text-muted-foreground">
            {achievementCatalog.filter((entry) => entry.unlockedAt).length} of{" "}
            {achievementCatalog.length} unlocked
          </span>
        </div>
        {achievementCatalog.length === 0 ? (
          <p className="text-sm text-muted-foreground">
            No achievements are defined yet.
          </p>
        ) : (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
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
                <Card key={achievement.slug} className="opacity-70">
                  <CardContent className="flex items-center gap-3 pt-6">
                    <span className="text-2xl grayscale" aria-hidden="true">
                      {achievement.icon}
                    </span>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-foreground">
                        {achievement.title}
                      </p>
                      <p className="mt-1 text-xs text-muted-foreground">
                        {achievement.description}
                      </p>
                      <p className="mt-1 text-xs font-medium text-warning">
                        Locked · +{achievement.xpReward} XP
                      </p>
                    </div>
                  </CardContent>
                </Card>
              ),
            )}
          </div>
        )}
      </section>

      <section className="space-y-4" aria-labelledby="profile-courses">
        <h2 id="profile-courses" className="text-xl font-bold">Course progress</h2>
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
              <CardContent className="space-y-3 pt-6">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="font-semibold">{course.title}</p>
                    <p className="text-sm text-zinc-600">
                      {completed} of {lessons.length} lessons complete
                    </p>
                  </div>
                  <Badge variant={percentage === 100 ? "default" : "secondary"}>
                    {percentage}%
                  </Badge>
                </div>
                <Progress value={percentage} />
              </CardContent>
            </Card>
          );
        })}
        {courses.length === 0 && (
          <p className="text-sm text-zinc-600">No published courses yet.</p>
        )}
      </section>

      <section aria-labelledby="profile-attempts">
        <h2 id="profile-attempts" className="mb-4 text-xl font-bold">
          Recent attempts
        </h2>
        {submissions.length > 0 ? (
          <ul className="divide-y divide-zinc-200 rounded-xl border border-zinc-200 bg-white">
            {submissions.map((submission) => (
              <li
                key={submission.id}
                className="flex flex-wrap items-center justify-between gap-3 p-4"
              >
                <Link
                  href={`/workspace/${submission.lesson.slug}`}
                  className="font-medium underline-offset-4 hover:underline"
                >
                  {submission.lesson.title}
                </Link>
                <span className="text-sm text-zinc-600">
                  {submission.isPassed ? "Passed" : "Needs another attempt"} ·{" "}
                  {submission.createdAt.toLocaleString()}
                </span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-sm text-zinc-600">
            Your lesson attempts will appear here.
          </p>
        )}
      </section>
    </div>
  );
}
