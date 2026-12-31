import { PrismaClient, type Prisma } from "@prisma/client";
import { ALL_CHALLENGE_SPECS } from "./challenge-specs";
import { CONCEPT_MODULES } from "./concept-lessons";
import type { ConceptQuizQuestion } from "./concept-lessons/types";
import { SEEDED_LEARNING_PATHS, type SeededLearningPath } from "./learning-paths";
import { PRACTICE_EXERCISES } from "./practice-exercises";
import { PRACTICE_MODULES } from "./practice-exercises/modules";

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

function quizQuestionRows(
  lessonId: string,
  questions: ConceptQuizQuestion[],
): Prisma.QuizQuestionCreateManyInput[] {
  return questions.map((question, index) => ({
    lessonId,
    prompt: question.prompt,
    type: question.type,
    optionsJson: question.options,
    correctJson: question.correct,
    explanation: question.explanation,
    orderIndex: index + 1,
  }));
}

/**
 * Seeds a quiz lesson and its questions as one unit. Existing lessons and their
 * questions are left untouched unless `--sync` is explicitly requested.
 */
async function ensureQuizLesson(
  input: Prisma.LessonUncheckedCreateInput,
  questions: ConceptQuizQuestion[],
) {
  const existing = await prisma.lesson.findUnique({
    where: { slug: input.slug },
    select: { id: true },
  });

  if (!existing) {
    await prisma.$transaction(async (transaction) => {
      const lesson = await transaction.lesson.create({ data: input });
      await transaction.quizQuestion.createMany({
        data: quizQuestionRows(lesson.id, questions),
      });
    });
    return;
  }

  if (!syncExisting) return;

  await prisma.$transaction(async (transaction) => {
    await transaction.lesson.update({
      where: { slug: input.slug },
      data: input,
    });
    await transaction.quizQuestion.deleteMany({
      where: { lessonId: existing.id },
    });
    await transaction.quizQuestion.createMany({
      data: quizQuestionRows(existing.id, questions),
    });
  });
}

async function ensureLearningPath(input: SeededLearningPath) {
  const existing = await prisma.learningPath.findUnique({
    where: { slug: input.slug },
    select: { id: true },
  });

  if (existing && !syncExisting) return;

  const { courseSlugs, ...pathData } = input;
  const courses = await prisma.course.findMany({
    where: { slug: { in: courseSlugs } },
    select: { id: true, slug: true },
  });
  if (courses.length !== courseSlugs.length) {
    throw new Error(
      `Learning path "${input.slug}" references a missing course.`,
    );
  }

  const courseIdBySlug = new Map(
    courses.map((course) => [course.slug, course.id]),
  );
  const pathCourses = courseSlugs.map((slug, index) => ({
    courseId: courseIdBySlug.get(slug) as string,
    orderIndex: index + 1,
  }));

  if (!existing) {
    await prisma.learningPath.create({
      data: {
        ...pathData,
        courses: { create: pathCourses },
      },
    });
    return;
  }

  await prisma.$transaction(async (transaction) => {
    await transaction.learningPath.update({
      where: { slug: input.slug },
      data: pathData,
    });
    await transaction.pathCourse.deleteMany({
      where: { pathId: existing.id },
    });
    await transaction.pathCourse.createMany({
      data: pathCourses.map((course) => ({
        pathId: existing.id,
        ...course,
      })),
    });
  });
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
    description:
      "Practice core Rust syntax and concepts through 100 small, output-checked exercises grouped by topic.",
    difficulty: "BEGINNER",
    orderIndex: 3,
    isPublished: true,
  });

  const conceptCourse = await ensureCourse({
    slug: "rust-concept-guides",
    title: "Rust Concept Guides",
    description:
      "Read focused explanations of ownership, data modeling, traits, lifetimes, iterators, smart pointers, concurrency, and advanced Rust, then check your understanding.",
    difficulty: "INTERMEDIATE",
    orderIndex: 4,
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

  for (const [moduleIndex, conceptModule] of CONCEPT_MODULES.entries()) {
    const moduleId = `rust-concept-guides-module-${String(moduleIndex + 1).padStart(2, "0")}`;
    const moduleDifficulty =
      moduleIndex < 2 ? "BEGINNER" : "INTERMEDIATE";

    await ensureModule({
      id: moduleId,
      courseId: conceptCourse.id,
      title: conceptModule.title,
      description: conceptModule.description,
      orderIndex: moduleIndex + 1,
    });

    for (const [articleIndex, article] of conceptModule.articles.entries()) {
      await ensureLesson({
        moduleId,
        slug: article.slug,
        title: article.title,
        lessonType: "ARTICLE",
        challengeDifficulty: moduleDifficulty,
        contentMarkdown: article.contentMarkdown,
        starterCode: "",
        solutionCode: "",
        testHarnessCode: "",
        expectedOutput: null,
        hintsJson: article.hintsJson,
        xpReward: article.xpReward,
        estimatedMinutes: article.estimatedMinutes,
        quizPassingScore: 70,
        orderIndex: articleIndex + 1,
      });
    }

    await ensureQuizLesson(
      {
        moduleId,
        slug: conceptModule.quiz.slug,
        title: conceptModule.quiz.title,
        lessonType: "QUIZ",
        challengeDifficulty: moduleDifficulty,
        contentMarkdown: conceptModule.quiz.contentMarkdown,
        starterCode: "",
        solutionCode: "",
        testHarnessCode: "",
        expectedOutput: null,
        hintsJson: conceptModule.quiz.hintsJson,
        xpReward: conceptModule.quiz.xpReward,
        estimatedMinutes: conceptModule.quiz.estimatedMinutes,
        quizPassingScore: conceptModule.quiz.quizPassingScore,
        orderIndex: conceptModule.articles.length + 1,
      },
      conceptModule.quiz.questions,
    );
  }

  for (const [moduleIndex, practiceModule] of PRACTICE_MODULES.entries()) {
    const practiceModuleRow = await ensureModule({
      id: practiceModule.id,
      courseId: practiceCourse.id,
      title: practiceModule.title,
      description: practiceModule.description,
      orderIndex: moduleIndex + 1,
    });

    for (
      let exerciseNumber = practiceModule.start;
      exerciseNumber <= practiceModule.end;
      exerciseNumber++
    ) {
      const spec = PRACTICE_EXERCISES[exerciseNumber - 1];
      if (!spec) {
        throw new Error(
          `Missing practice exercise ${exerciseNumber} for module "${practiceModule.id}".`,
        );
      }

      await ensureLesson({
        moduleId: practiceModuleRow.id,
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
        orderIndex: exerciseNumber - practiceModule.start + 1,
      });
    }
  }

  for (const learningPath of SEEDED_LEARNING_PATHS) {
    await ensureLearningPath(learningPath);
  }

  console.log(
    `Seeded ${ALL_CHALLENGE_SPECS.length} Rust Fundamentals lessons, ${CONCEPT_MODULES.reduce(
      (total, module) => total + module.articles.length + 1,
      0,
    )} concept articles/quizzes, ${PRACTICE_EXERCISES.length} Rust practice exercises, and ${SEEDED_LEARNING_PATHS.length} learning paths. Existing records were ${syncExisting ? "synced with the checked-in content" : "left untouched"}.`,
  );
}

main()
  .then(() => prisma.$disconnect())
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
