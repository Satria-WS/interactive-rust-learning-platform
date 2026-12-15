import { PrismaClient, type Prisma } from "@prisma/client";
import { ALL_CHALLENGE_SPECS } from "./challenge-specs";
import { PRACTICE_EXERCISES } from "./practice-exercises";

const prisma = new PrismaClient();

/**
 * Seeds are additive by default so they never clobber curriculum edited in
 * the admin studio. Pass `--sync` (or set SEED_SYNC=1) to deliberately
 * restore the checked-in content over existing records.
 */
const syncExisting =
  process.env.SEED_SYNC === "1" || process.argv.includes("--sync");

async function ensureCourse(input: {
  slug: string;
  title: string;
  description: string;
  difficulty: "BEGINNER" | "INTERMEDIATE" | "ADVANCED";
  orderIndex: number;
  isPublished: boolean;
}) {
  const existing = await prisma.course.findUnique({
    where: { slug: input.slug },
    select: { id: true },
  });

  if (!existing) {
    return prisma.course.create({ data: input });
  }

  if (syncExisting) {
    await prisma.course.update({
      where: { id: existing.id },
      data: {
        title: input.title,
        description: input.description,
        difficulty: input.difficulty,
        orderIndex: input.orderIndex,
        isPublished: input.isPublished,
      },
    });
  }

  return existing;
}

async function ensureModule(input: {
  id: string;
  courseId: string;
  title: string;
  description: string;
  orderIndex: number;
}) {
  const existing = await prisma.module.findUnique({
    where: { id: input.id },
    select: { id: true },
  });

  if (!existing) {
    return prisma.module.create({ data: input });
  }

  if (syncExisting) {
    await prisma.module.update({
      where: { id: input.id },
      data: {
        courseId: input.courseId,
        title: input.title,
        description: input.description,
        orderIndex: input.orderIndex,
      },
    });
  }

  return existing;
}

async function ensureLesson(input: Prisma.LessonUncheckedCreateInput) {
  const existing = await prisma.lesson.findUnique({
    where: { slug: input.slug },
    select: { id: true },
  });

  if (!existing) {
    await prisma.lesson.create({ data: input });
    return;
  }

  if (syncExisting) {
    await prisma.lesson.update({
      where: { slug: input.slug },
      data: input,
    });
  }
}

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
  const fundamentalsCourse = await ensureCourse({
    slug: "rust-fundamentals",
    title: "Rust Fundamentals",
    description: "Learn the first steps of Rust by writing small programs and seeing their output.",
    difficulty: "BEGINNER",
    orderIndex: 1,
    isPublished: true,
  });

  const beyondBasicsCourse = await ensureCourse({
    slug: "rust-beyond-basics",
    title: "Rust Beyond Basics",
    description: "A follow-up course for ownership, collections, error handling, traits, and advanced Rust.",
    difficulty: "INTERMEDIATE",
    orderIndex: 2,
    isPublished: true,
  });

  const practiceCourse = await ensureCourse({
    slug: "rust-practice-exercises",
    title: "100 Rust Practice Exercises",
    description: "A pilot catalog for 100 focused Rust exercises. The first five cover syntax, strings, and formatting.",
    difficulty: "BEGINNER",
    orderIndex: 3,
    isPublished: true,
  });

  if (syncExisting) {
    await prisma.course.updateMany({
      where: { slug: { in: ["rust-ownership-and-borrowing", "rust-concurrency"] } },
      data: { isPublished: false },
    });
    await prisma.learningPath.updateMany({
      where: { slug: "rust-developer" },
      data: { isPublished: false },
    });
  }

  for (const [moduleIndex, module] of modules.entries()) {
    const moduleId = `rust-fundamentals-module-${String(moduleIndex + 1).padStart(2, "0")}`;
    await ensureModule({
      id: moduleId,
      courseId: moduleIndex === 0 ? fundamentalsCourse.id : beyondBasicsCourse.id,
      title: module.title,
      description: module.description,
      orderIndex: moduleIndex === 0 ? 1 : moduleIndex,
    });
  }

  for (const spec of ALL_CHALLENGE_SPECS) {
    const moduleId = `rust-fundamentals-module-${String(spec.moduleIndex + 1).padStart(2, "0")}`;
    await ensureLesson({
      moduleId,
      slug: spec.slug,
      title: spec.title,
      lessonType: "CODING",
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
    });
  }

  const practiceModule = await ensureModule({
    id: "rust-practice-exercises-module-01",
    courseId: practiceCourse.id,
    title: "Syntax, Printing & Variables",
    description: "Practice strings, formatting, and code comments.",
    orderIndex: 1,
  });

  for (const [index, spec] of PRACTICE_EXERCISES.entries()) {
    await ensureLesson({
      moduleId: practiceModule.id,
      slug: spec.slug,
      title: spec.title,
      lessonType: "CODING",
      challengeDifficulty: "BEGINNER",
      contentMarkdown: spec.promptMarkdown,
      starterCode: spec.starterCode,
      solutionCode: spec.solutionCode,
      testHarnessCode: "",
      expectedOutput: spec.expectedOutput,
      hintsJson: spec.hintsJson,
      xpReward: 10,
      estimatedMinutes: spec.estimatedMinutes,
      quizPassingScore: 70,
      orderIndex: index + 1,
    });
  }

  console.log(
    `Seeded ${ALL_CHALLENGE_SPECS.length} Rust Fundamentals lessons and ${PRACTICE_EXERCISES.length} Rust practice exercises. Existing records were ${syncExisting ? "synced with the checked-in content" : "left untouched"}.`,
  );
}

main()
  .then(() => prisma.$disconnect())
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
