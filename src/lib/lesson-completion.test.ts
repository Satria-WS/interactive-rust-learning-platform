import { randomUUID } from "node:crypto";
import { mkdtemp, readFile, readdir, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";

import { PrismaClient } from "@prisma/client";
import { afterAll, beforeAll, describe, expect, it } from "vitest";

import {
  recordLessonAttempt,
  recordLessonCompletion,
} from "./lesson-completion";
import { hasCompletedCourse } from "./gamification";

let prisma: PrismaClient;
let tempDirectory: string;

function splitMigrationStatements(sql: string): string[] {
  return sql
    .replace(/^--.*$/gm, "")
    .split(";")
    .map((statement) => statement.trim())
    .filter(Boolean);
}

async function resetDatabase(client: PrismaClient) {
  const tables = await client.$queryRawUnsafe<{ name: string }[]>(
    "SELECT name FROM sqlite_master WHERE type = 'table' AND name NOT LIKE 'sqlite_%'",
  );
  await client.$executeRawUnsafe("PRAGMA foreign_keys=OFF");
  for (const { name } of tables) {
    const quoted = `"${name.replaceAll('"', '""')}"`;
    await client.$executeRawUnsafe(`DROP TABLE IF EXISTS ${quoted}`);
  }
}

async function applyMigrations(client: PrismaClient) {
  await resetDatabase(client);
  const migrationsDirectory = path.join(process.cwd(), "prisma", "migrations");
  const migrations = (await readdir(migrationsDirectory, { withFileTypes: true }))
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name)
    .sort();

  for (const migration of migrations) {
    const sql = await readFile(
      path.join(migrationsDirectory, migration, "migration.sql"),
      "utf8",
    );
    for (const statement of splitMigrationStatements(sql)) {
      await client.$executeRawUnsafe(statement);
    }
  }
}

async function seedLessonFixture(suffix: string) {
  const user = await prisma.user.create({
    data: {
      id: `user-${suffix}`,
      name: "Ferris",
      email: `ferris-${suffix}@example.com`,
      emailVerified: true,
    },
  });

  const course = await prisma.course.create({
    data: {
      slug: `course-${suffix}`,
      title: "Test Course",
      description: "Test course",
      difficulty: "BEGINNER",
      orderIndex: 1,
      isPublished: true,
    },
  });

  const lessonModule = await prisma.module.create({
    data: {
      courseId: course.id,
      title: "Test Module",
      description: "Test module",
      orderIndex: 1,
    },
  });

  const lesson = await prisma.lesson.create({
    data: {
      moduleId: lessonModule.id,
      slug: `lesson-${suffix}`,
      title: "Test Lesson",
      lessonType: "CODING",
      contentMarkdown: "Solve it",
      starterCode: "fn main() {}",
      solutionCode: "fn main() {}",
      testHarnessCode: "",
      hintsJson: [],
      xpReward: 10,
      orderIndex: 1,
    },
  });

  return { user, lesson };
}

beforeAll(async () => {
  tempDirectory = await mkdtemp(path.join(tmpdir(), "karatrust-completion-"));
  const databaseFile = path.join(tempDirectory, "test.db");
  prisma = new PrismaClient({
    datasources: {
      db: { url: `file:${databaseFile.replaceAll("\\", "/")}` },
    },
  });
  await applyMigrations(prisma);

  await prisma.achievement.create({
    data: {
      slug: "first-lesson",
      title: "First Steps",
      description: "Complete your first lesson.",
      icon: "🎓",
      xpReward: 50,
    },
  });
}, 30_000);

afterAll(async () => {
  await prisma?.$disconnect();
  if (tempDirectory) {
    await rm(tempDirectory, { recursive: true, force: true });
  }
});

describe("recordLessonCompletion", () => {
  it("awards lesson XP and badges only on the first completion", async () => {
    const { user, lesson } = await seedLessonFixture(randomUUID());
    const now = new Date("2026-01-01T10:00:00.000Z");
    const input = {
      userId: user.id,
      lesson,
      now,
      savedCode: "fn main() { println!(\"hi\"); }",
      incrementAttempts: true,
    };

    const first = await prisma.$transaction((transaction) =>
      recordLessonCompletion(transaction, input),
    );
    const second = await prisma.$transaction((transaction) =>
      recordLessonCompletion(transaction, input),
    );

    expect(first.firstCompletion).toBe(true);
    expect(first.xpEarned).toBe(60);
    expect(first.awardedBadges.map((badge) => badge.slug)).toEqual([
      "first-lesson",
    ]);
    expect(second.firstCompletion).toBe(false);
    expect(second.xpEarned).toBe(0);
    expect(second.awardedBadges).toEqual([]);

    const [storedUser, progress, achievementCount] = await Promise.all([
      prisma.user.findUniqueOrThrow({ where: { id: user.id } }),
      prisma.userLessonProgress.findUniqueOrThrow({
        where: {
          userId_lessonId: { userId: user.id, lessonId: lesson.id },
        },
      }),
      prisma.userAchievement.count({ where: { userId: user.id } }),
    ]);

    expect(storedUser.totalXp).toBe(60);
    expect(storedUser.currentStreak).toBe(1);
    expect(storedUser.longestStreak).toBe(1);
    expect(progress.status).toBe("COMPLETED");
    expect(progress.attemptsCount).toBe(2);
    expect(progress.completedAt?.toISOString()).toBe(now.toISOString());
    expect(achievementCount).toBe(1);
  });

  it("keeps a completed lesson complete when a later attempt fails", async () => {
    const { user, lesson } = await seedLessonFixture(randomUUID());

    await prisma.$transaction((transaction) =>
      recordLessonCompletion(transaction, {
        userId: user.id,
        lesson,
        now: new Date("2026-01-01T10:00:00.000Z"),
        savedCode: "fn main() {}",
        incrementAttempts: true,
      }),
    );

    const attemptsCount = await prisma.$transaction((transaction) =>
      recordLessonAttempt(transaction, {
        userId: user.id,
        lessonId: lesson.id,
        savedCode: "not valid rust",
      }),
    );

    const progress = await prisma.userLessonProgress.findUniqueOrThrow({
      where: { userId_lessonId: { userId: user.id, lessonId: lesson.id } },
    });

    expect(attemptsCount).toBe(2);
    expect(progress.status).toBe("COMPLETED");
    expect(progress.attemptsCount).toBe(2);
    expect(progress.savedCode).toBe("not valid rust");
  });

  it("detects a completed published course with a single aggregate query", async () => {
    const { user, lesson } = await seedLessonFixture(randomUUID());

    const before = await prisma.$transaction((transaction) =>
      hasCompletedCourse(transaction, user.id),
    );
    expect(before).toBe(false);

    await prisma.$transaction((transaction) =>
      recordLessonCompletion(transaction, {
        userId: user.id,
        lesson,
        now: new Date("2026-01-01T10:00:00.000Z"),
        savedCode: "fn main() {}",
        incrementAttempts: true,
      }),
    );

    const after = await prisma.$transaction((transaction) =>
      hasCompletedCourse(transaction, user.id),
    );
    expect(after).toBe(true);
  });
});
