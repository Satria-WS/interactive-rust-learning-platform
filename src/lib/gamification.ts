import type { LessonType, Prisma } from "@prisma/client";

/**
 * XP -> level curve. Kept in one place so server actions, queries and UI agree.
 * Level `L` starts at `LEVEL_XP_BASE * (L - 1) ** 1.5` XP, so the first lesson
 * (50 XP) does not immediately jump a brand-new account to level 5.
 */
export const LEVEL_XP_BASE = 100;
export const LEVEL_XP_EXPONENT = 1.5;

export const FIRST_LESSON_ACHIEVEMENT = "first-lesson";
export const SEVEN_DAY_STREAK_ACHIEVEMENT = "seven-day-streak";
export const TEN_LESSONS_ACHIEVEMENT = "ten-lessons";
export const COURSE_COMPLETE_ACHIEVEMENT = "course-complete";
export const NO_HINT_SOLVE_ACHIEVEMENT = "no-hint-solve";

export type LevelProgress = {
  level: number;
  xpIntoLevel: number;
  xpForNextLevel: number;
  xpToNextLevel: number;
  progressPercentage: number;
};

export type AchievementAward = {
  slug: string;
  title: string;
  description: string;
  icon: string;
  xpReward: number;
};

export type AchievementContext = {
  completedLessons: number;
  currentStreak: number;
  hasCompletedCourse: boolean;
  lessonType?: LessonType;
  lessonCompletedFirstTime?: boolean;
  lessonHintsCount?: number;
};

export function calculateLevel(totalXp: number): number {
  if (!Number.isFinite(totalXp) || totalXp < LEVEL_XP_BASE) return 1;
  let level = 1;
  while (totalXp >= getXpForLevel(level + 1)) {
    level++;
  }
  return level;
}

/** First total XP that reaches `level`. Inverse of {@link calculateLevel}. */
export function getXpForLevel(level: number): number {
  if (level <= 1) return 0;
  return Math.round(LEVEL_XP_BASE * Math.pow(level - 1, LEVEL_XP_EXPONENT));
}

export function getLevelProgress(totalXp: number): LevelProgress {
  const safeXp = Math.max(0, Math.floor(totalXp));
  const level = calculateLevel(safeXp);
  const levelStartXp = getXpForLevel(level);
  const nextLevelXp = getXpForLevel(level + 1);
  const xpForNextLevel = Math.max(1, nextLevelXp - levelStartXp);
  const xpIntoLevel = Math.max(0, safeXp - levelStartXp);

  return {
    level,
    xpIntoLevel,
    xpForNextLevel,
    xpToNextLevel: Math.max(0, nextLevelXp - safeXp),
    progressPercentage: Math.min(
      100,
      Math.round((xpIntoLevel / xpForNextLevel) * 100),
    ),
  };
}

export function getEligibleAchievementSlugs(context: AchievementContext): string[] {
  const slugs: string[] = [];

  if (context.completedLessons >= 1) {
    slugs.push(FIRST_LESSON_ACHIEVEMENT);
  }
  if (context.completedLessons >= 10) {
    slugs.push(TEN_LESSONS_ACHIEVEMENT);
  }
  if (context.currentStreak >= 7) {
    slugs.push(SEVEN_DAY_STREAK_ACHIEVEMENT);
  }
  if (context.hasCompletedCourse) {
    slugs.push(COURSE_COMPLETE_ACHIEVEMENT);
  }
  if (
    context.lessonType === "CODING" &&
    context.lessonCompletedFirstTime === true &&
    (context.lessonHintsCount ?? 0) === 0
  ) {
    slugs.push(NO_HINT_SOLVE_ACHIEVEMENT);
  }

  return slugs;
}

/**
 * Awards every newly-eligible badge for `userId` inside the caller's transaction.
 * Idempotent: already-owned badges are skipped before insert, so re-running is safe.
 */
export async function awardAchievements(
  tx: Prisma.TransactionClient,
  userId: string,
  context: AchievementContext,
): Promise<{ awards: AchievementAward[]; xpAwarded: number }> {
  const slugs = getEligibleAchievementSlugs(context);
  if (slugs.length === 0) return { awards: [], xpAwarded: 0 };

  const [definitions, owned] = await Promise.all([
    tx.achievement.findMany({
      where: { slug: { in: slugs } },
      orderBy: { xpReward: "asc" },
      select: {
        id: true,
        slug: true,
        title: true,
        description: true,
        icon: true,
        xpReward: true,
      },
    }),
    tx.userAchievement.findMany({
      where: { userId, achievement: { slug: { in: slugs } } },
      select: { achievementId: true },
    }),
  ]);

  const ownedIds = new Set(owned.map((entry) => entry.achievementId));
  const newlyEarned = definitions.filter(
    (definition) => !ownedIds.has(definition.id),
  );
  if (newlyEarned.length === 0) return { awards: [], xpAwarded: 0 };

  // SQLite has no `skipDuplicates`; ownership was filtered above inside the
  // same transaction, so a plain createMany cannot collide.
  await tx.userAchievement.createMany({
    data: newlyEarned.map((definition) => ({
      userId,
      achievementId: definition.id,
    })),
  });

  const xpAwarded = newlyEarned.reduce(
    (total, definition) => total + definition.xpReward,
    0,
  );
  if (xpAwarded > 0) {
    await tx.user.update({
      where: { id: userId },
      data: { totalXp: { increment: xpAwarded } },
    });
  }

  return {
    awards: newlyEarned.map(({ slug, title, description, icon, xpReward }) => ({
      slug,
      title,
      description,
      icon,
      xpReward,
    })),
    xpAwarded,
  };
}

export async function hasCompletedCourse(
  tx: Prisma.TransactionClient,
  userId: string,
): Promise<boolean> {
  const courses = await tx.course.findMany({
    where: { isPublished: true },
    select: {
      id: true,
      modules: { select: { lessons: { select: { id: true } } } },
    },
  });

  const lessonIds = [
    ...new Set(
      courses.flatMap((course) =>
        course.modules.flatMap((module) =>
          module.lessons.map((lesson) => lesson.id),
        ),
      ),
    ),
  ];
  if (lessonIds.length === 0) return false;

  const completed = await tx.userLessonProgress.findMany({
    where: { userId, status: "COMPLETED", lessonId: { in: lessonIds } },
    select: { lessonId: true },
  });
  const completedIds = new Set(completed.map((progress) => progress.lessonId));

  return courses.some((course) => {
    const courseLessonIds = course.modules.flatMap((module) =>
      module.lessons.map((lesson) => lesson.id),
    );
    return (
      courseLessonIds.length > 0 &&
      courseLessonIds.every((lessonId) => completedIds.has(lessonId))
    );
  });
}

/** Normalises any timestamp to 00:00 UTC, the bucket key for `UserDailyActivity`. */
export function getUtcDate(date = new Date()): Date {
  return new Date(
    Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate()),
  );
}

export async function recordDailyActivity(
  tx: Prisma.TransactionClient,
  userId: string,
  activity: { xpEarned: number; streakCount: number; date?: Date },
): Promise<void> {
  const date = getUtcDate(activity.date ?? new Date());

  await tx.userDailyActivity.upsert({
    where: { userId_date: { userId, date } },
    update: {
      xpEarned: { increment: activity.xpEarned },
      streakCount: activity.streakCount,
    },
    create: {
      userId,
      date,
      xpEarned: activity.xpEarned,
      streakCount: activity.streakCount,
    },
  });
}

export function describeAwards(awards: AchievementAward[]): string {
  if (awards.length === 0) return "";

  const names = awards.map((award) => `${award.icon} ${award.title}`).join(", ");
  return ` New badge${awards.length > 1 ? "s" : ""}: ${names}.`;
}
