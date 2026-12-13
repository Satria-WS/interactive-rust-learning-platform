import { PrismaClient } from "@prisma/client";
import { PRACTICE_EXERCISES } from "./practice-exercises";

const prisma = new PrismaClient();

async function main() {
  try {
    const course = await prisma.course.findUnique({
      where: { slug: "rust-practice-exercises" },
      select: {
        isPublished: true,
        modules: {
          orderBy: { orderIndex: "asc" },
          select: {
            lessons: {
              orderBy: { orderIndex: "asc" },
              select: {
                slug: true,
                title: true,
                orderIndex: true,
                contentMarkdown: true,
                starterCode: true,
                solutionCode: true,
                expectedOutput: true,
                testHarnessCode: true,
              },
            },
          },
        },
      },
    });

    if (!course?.isPublished || course.modules.length !== 1) {
      throw new Error(
        'Expected a published "rust-practice-exercises" course with exactly one module. Run `npx tsx prisma/seed.ts` first.',
      );
    }

    const lessons = course.modules[0].lessons;
    if (lessons.length !== PRACTICE_EXERCISES.length) {
      throw new Error(
        `Expected ${PRACTICE_EXERCISES.length} practice lessons, found ${lessons.length}.`,
      );
    }

    for (const [index, exercise] of PRACTICE_EXERCISES.entries()) {
      const lesson = lessons[index];
      if (
        lesson.slug !== exercise.slug ||
        lesson.title !== exercise.title ||
        lesson.orderIndex !== index + 1 ||
        lesson.contentMarkdown !== exercise.promptMarkdown ||
        lesson.starterCode !== exercise.starterCode ||
        lesson.solutionCode !== exercise.solutionCode ||
        lesson.expectedOutput !== exercise.expectedOutput ||
        lesson.testHarnessCode !== ""
      ) {
        throw new Error(
          `Seeded practice lesson ${index + 1} (${exercise.slug}) does not match its authored spec.`,
        );
      }
    }

    console.log(
      `Practice catalog seed verified: ${lessons.length} published lessons in the expected order.`,
    );
  } finally {
    await prisma.$disconnect();
  }
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
