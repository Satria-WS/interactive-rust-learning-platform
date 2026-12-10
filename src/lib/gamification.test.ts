import { describe, expect, it } from "vitest";

import {
  calculateLevel,
  describeAwards,
  getEligibleAchievementSlugs,
  getLevelProgress,
  getUtcDate,
  getXpForLevel,
} from "./gamification";

describe("calculateLevel", () => {
  it("keeps a new account at level 1 below the first threshold", () => {
    expect(calculateLevel(0)).toBe(1);
    expect(calculateLevel(99)).toBe(1);
  });

  it("levels up exactly at each threshold", () => {
    for (let level = 2; level <= 20; level++) {
      expect(calculateLevel(getXpForLevel(level) - 1)).toBe(level - 1);
      expect(calculateLevel(getXpForLevel(level))).toBe(level);
    }
  });

  it("never decreases as XP grows", () => {
    let previous = 0;
    for (let xp = 0; xp <= 5000; xp += 25) {
      const level = calculateLevel(xp);
      expect(level).toBeGreaterThanOrEqual(previous);
      previous = level;
    }
  });

  it("treats invalid XP as level 1", () => {
    expect(calculateLevel(-50)).toBe(1);
    expect(calculateLevel(Number.NaN)).toBe(1);
  });
});

describe("getLevelProgress", () => {
  it("starts at 0% on a fresh account", () => {
    expect(getLevelProgress(0)).toEqual({
      level: 1,
      xpIntoLevel: 0,
      xpForNextLevel: getXpForLevel(2),
      xpToNextLevel: getXpForLevel(2),
      progressPercentage: 0,
    });
  });

  it("reports the span of the current level", () => {
    const progress = getLevelProgress(getXpForLevel(3) + 10);
    expect(progress.level).toBe(3);
    expect(progress.xpIntoLevel).toBe(10);
    expect(progress.xpForNextLevel).toBe(
      getXpForLevel(4) - getXpForLevel(3),
    );
    expect(progress.xpToNextLevel).toBe(progress.xpForNextLevel - 10);
  });

  it("keeps the percentage inside 0-100 for any XP", () => {
    for (const xp of [0, 1, 99, 100, 500, 12_345, 1_000_000]) {
      const progress = getLevelProgress(xp);
      expect(progress.progressPercentage).toBeGreaterThanOrEqual(0);
      expect(progress.progressPercentage).toBeLessThanOrEqual(100);
      expect(progress.xpIntoLevel + progress.xpToNextLevel).toBe(
        progress.xpForNextLevel,
      );
    }
  });
});

describe("getEligibleAchievementSlugs", () => {
  const base = {
    completedLessons: 0,
    currentStreak: 0,
    hasCompletedCourse: false,
  };

  it("awards nothing for a blank context", () => {
    expect(getEligibleAchievementSlugs(base)).toEqual([]);
  });

  it("awards the first-lesson badge after one completion", () => {
    expect(
      getEligibleAchievementSlugs({ ...base, completedLessons: 1 }),
    ).toEqual(["first-lesson"]);
  });

  it("awards ten-lessons and the streak badge together with first-lesson", () => {
    expect(
      getEligibleAchievementSlugs({
        ...base,
        completedLessons: 10,
        currentStreak: 7,
      }),
    ).toEqual(["first-lesson", "ten-lessons", "seven-day-streak"]);
  });

  it("awards course-complete when the last lesson finishes a course", () => {
    expect(
      getEligibleAchievementSlugs({
        ...base,
        completedLessons: 1,
        hasCompletedCourse: true,
      }),
    ).toContain("course-complete");
  });

  it("requires a first-time coding solve with no hints opened", () => {
    expect(
      getEligibleAchievementSlugs({
        ...base,
        lessonType: "CODING",
        lessonCompletedFirstTime: true,
        lessonHintsCount: 0,
      }),
    ).toContain("no-hint-solve");

    expect(
      getEligibleAchievementSlugs({
        ...base,
        lessonType: "CODING",
        lessonCompletedFirstTime: true,
        lessonHintsCount: 1,
      }),
    ).not.toContain("no-hint-solve");

    expect(
      getEligibleAchievementSlugs({
        ...base,
        lessonType: "ARTICLE",
        lessonCompletedFirstTime: true,
        lessonHintsCount: 0,
      }),
    ).not.toContain("no-hint-solve");
  });
});

describe("getUtcDate", () => {
  it("drops the time component so one UTC day maps to one bucket", () => {
    expect(
      getUtcDate(new Date(Date.UTC(2026, 2, 5, 23, 59, 59))).toISOString(),
    ).toBe("2026-03-05T00:00:00.000Z");
    expect(
      getUtcDate(new Date(Date.UTC(2026, 2, 5, 0, 0, 1))).toISOString(),
    ).toBe("2026-03-05T00:00:00.000Z");
  });
});

describe("describeAwards", () => {
  it("returns an empty string when nothing was awarded", () => {
    expect(describeAwards([])).toBe("");
  });

  it("lists every badge with its icon and pluralises the lead-in", () => {
    const text = describeAwards([
      { slug: "a", title: "First Steps", description: "", icon: "🎓", xpReward: 50 },
      { slug: "b", title: "Bookworm", description: "", icon: "📚", xpReward: 150 },
    ]);
    expect(text).toContain("New badges:");
    expect(text).toContain("🎓 First Steps");
    expect(text).toContain("📚 Bookworm");
  });
});
