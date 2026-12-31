import { PrismaClient } from "@prisma/client";

import { PRACTICE_EXERCISES } from "./practice-exercises";
import { PRACTICE_MODULES } from "./practice-exercises/modules";

const prisma = new PrismaClient();

/**
 * One-time structural normalization for databases seeded before the practice
 * catalog was split into themed modules.
 *
 * This script only moves the 100 seed-owned lessons and updates the eight
 * seed-owned module records. It does not touch lesson content, progress, XP, or
 * any other module. Run `npm run db:seed` first so the courses and lessons
 * exist, then run this script once. It is safe to run more than once.
 */
async function main() {
  const course = await prisma.course.findUnique({
    where: { slug: "rust-practice-exercises" },
    select: { id: true },
  });
  if (!course) {
    throw new Error(
      "Course rust-practice-exercises not found. Run npm run db:seed first.",
    );
  }

  let moved = 0;
  let missing = 0;
  const seen = new Set<string>();

  for (const [moduleIndex, practiceModule] of PRACTICE_MODULES.entries()) {
    const practiceModuleRow = await prisma.module.upsert({
      where: { id: practiceModule.id },
      update: {
        courseId: course.id,
        title: practiceModule.title,
        description: practiceModule.description,
        orderIndex: moduleIndex + 1,
      },
      create: {
        id: practiceModule.id,
        courseId: course.id,
        title: practiceModule.title,
        description: practiceModule.description,
        orderIndex: moduleIndex + 1,
      },
      select: { id: true },
    });

    for (
      let exerciseNumber = practiceModule.start;
      exerciseNumber <= practiceModule.end;
      exerciseNumber++
    ) {
      const spec = PRACTICE_EXERCISES[exerciseNumber - 1];
      if (!spec) {
        throw new Error(`Missing practice exercise ${exerciseNumber}.`);
      }
      if (seen.has(spec.slug)) {
        throw new Error(`Duplicate practice exercise slug: ${spec.slug}`);
      }
      seen.add(spec.slug);

      const result = await prisma.lesson.updateMany({
        where: { slug: spec.slug, lessonType: "CODING" },
        data: {
          moduleId: practiceModuleRow.id,
          orderIndex: exerciseNumber - practiceModule.start + 1,
        },
      });
      if (result.count === 0) {
        missing += 1;
      } else {
        moved += 1;
      }
    }
  }

  console.log(
    `Normalized ${PRACTICE_MODULES.length} practice modules and ${moved} practice lessons.` +
      (missing > 0
        ? ` ${missing} seeded practice lessons were not found and were skipped.`
        : ""),
  );
}

main()
  .then(() => prisma.$disconnect())
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
