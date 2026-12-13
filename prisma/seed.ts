import { PrismaClient } from "@prisma/client";
import { ALL_CHALLENGE_SPECS } from "./challenge-specs";

const prisma = new PrismaClient();

const modules = [
  { title: "First Rust Programs", description: "Print text, use variables, and read program output." },
  { title: "Ownership and Borrowing", description: "Ownership, references, slices, and character data." },
  { title: "Structs and Methods", description: "Modeling values with structs, constructors, and inherent methods." },
  { title: "Enums, Collections, and Error Handling", description: "Enums, matching, vectors, maps, Option, and Result." },
  { title: "Traits and Generics", description: "Reusable APIs, trait bounds, objects, and associated types." },
  { title: "Lifetimes", description: "References that stay valid for as long as the data requires." },
  { title: "Closures and Iterators", description: "Transforming data with closures and lazy iterator pipelines." },
  { title: "Smart Pointers", description: "Heap allocation, cleanup, shared ownership, and interior mutability." },
  { title: "Concurrency", description: "Threads, channels, synchronization, and shared state." },
  { title: "Advanced Rust", description: "Patterns, traits, macros, defaults, and macro applications." },
] as const;

async function main() {
  const fundamentalsCourse = await prisma.course.upsert({
    where: { slug: "rust-fundamentals" },
    update: {
      title: "Rust Fundamentals",
      description: "Learn the first steps of Rust by writing small programs and seeing their output.",
      difficulty: "BEGINNER",
      orderIndex: 1,
      isPublished: true,
    },
    create: {
      slug: "rust-fundamentals",
      title: "Rust Fundamentals",
      description: "Learn the first steps of Rust by writing small programs and seeing their output.",
      difficulty: "BEGINNER",
      orderIndex: 1,
      isPublished: true,
    },
  });

  const beyondBasicsCourse = await prisma.course.upsert({
    where: { slug: "rust-beyond-basics" },
    update: {
      title: "Rust Beyond Basics",
      description: "A follow-up course for ownership, collections, error handling, traits, and advanced Rust.",
      difficulty: "INTERMEDIATE",
      orderIndex: 2,
      isPublished: false,
    },
    create: {
      slug: "rust-beyond-basics",
      title: "Rust Beyond Basics",
      description: "A follow-up course for ownership, collections, error handling, traits, and advanced Rust.",
      difficulty: "INTERMEDIATE",
      orderIndex: 2,
      isPublished: false,
    },
  });

  const existingLessons = await prisma.lesson.findMany({
    where: { module: { courseId: { in: [fundamentalsCourse.id, beyondBasicsCourse.id] } } },
    select: { id: true, orderIndex: true },
  });
  const lessonIdByOrder = new Map(
    existingLessons.map((lesson) => [lesson.orderIndex, lesson.id]),
  );

  await prisma.course.updateMany({
    where: { slug: { in: ["rust-ownership-and-borrowing", "rust-concurrency"] } },
    data: { isPublished: false },
  });
  await prisma.learningPath.updateMany({
    where: { slug: "rust-developer" },
    data: { isPublished: false },
  });

  for (const [moduleIndex, module] of modules.entries()) {
    const moduleId = `rust-fundamentals-module-${String(moduleIndex + 1).padStart(2, "0")}`;
    const courseId = moduleIndex === 0 ? fundamentalsCourse.id : beyondBasicsCourse.id;
    await prisma.module.upsert({
      where: { id: moduleId },
      update: {
        courseId,
        title: module.title,
        description: module.description,
        orderIndex: moduleIndex === 0 ? 1 : moduleIndex,
      },
      create: {
        id: moduleId,
        courseId,
        title: module.title,
        description: module.description,
        orderIndex: moduleIndex === 0 ? 1 : moduleIndex,
      },
    });
  }

  for (const spec of ALL_CHALLENGE_SPECS) {
    const moduleId = `rust-fundamentals-module-${String(spec.moduleIndex + 1).padStart(2, "0")}`;
    const existingId = lessonIdByOrder.get(spec.number);
    const lessonData = {
      moduleId,
      slug: spec.slug,
      title: spec.title,
      lessonType: "CODING" as const,
      challengeDifficulty: spec.difficulty,
      contentMarkdown: spec.promptMarkdown,
      starterCode: spec.starterCode,
      solutionCode: spec.solutionCode,
      testHarnessCode: spec.testHarnessCode,
      expectedOutput: spec.expectedOutput,
      hintsJson: spec.hintsJson,
      xpReward: spec.xpReward,
      estimatedMinutes: spec.estimatedMinutes,
      quizPassingScore: 70,
      orderIndex: spec.number,
    };

    if (existingId) {
      await prisma.lesson.update({
        where: { id: existingId },
        data: lessonData,
      });
    } else {
      await prisma.lesson.create({ data: lessonData });
    }
  }

  const seededSlugs = ALL_CHALLENGE_SPECS.map((spec) => spec.slug);
  const staleLessons = await prisma.lesson.findMany({
    where: {
      module: { courseId: { in: [fundamentalsCourse.id, beyondBasicsCourse.id] } },
      slug: { notIn: seededSlugs },
    },
    select: { slug: true },
  });
  if (staleLessons.length > 0) {
    throw new Error(
      `Found ${staleLessons.length} unrecognized Rust Fundamentals lesson(s): ${staleLessons.map((lesson) => lesson.slug).join(", ")}. Move or review them before reseeding; they were not deleted.`,
    );
  }

  console.log(
    `Seeded ${ALL_CHALLENGE_SPECS.filter((spec) => spec.number <= 12).length} beginner challenges and moved the remaining lessons to the unpublished Rust Beyond Basics course.`,
  );
}

main()
  .then(() => prisma.$disconnect())
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
