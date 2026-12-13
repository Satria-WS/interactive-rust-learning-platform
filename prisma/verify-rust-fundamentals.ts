import { PrismaClient } from "@prisma/client";
import { executeRustCode, DEFAULT_RUNNER_OPTIONS } from "@/lib/rust-runner";
import { didAllTestsPass, countTestResults } from "@/lib/cargo-test";
import { matchesExpectedOutput } from "@/lib/program-output";
import { ALL_CHALLENGE_SPECS } from "./challenge-specs";

const prisma = new PrismaClient();
const EXPECTED_LESSON_COUNT = ALL_CHALLENGE_SPECS.length;

type Failure = {
  number: number;
  slug: string;
  details: string;
};

type Runnable = {
  number: number;
  slug: string;
  code: string;
  expectedOutput: string | null;
};

function parseArgs(argv: string[]): { only?: number[] } {
  const filter = argv.find((arg) => arg.startsWith("--lessons="));
  if (!filter) return {};
  const numbers = filter
    .slice("--lessons=".length)
    .split(",")
    .map((part) => Number(part))
    .filter(
      (value) =>
        Number.isInteger(value) &&
        value >= 1 &&
        value <= EXPECTED_LESSON_COUNT,
    );
  return numbers.length > 0 ? { only: numbers } : {};
}

async function main() {
  const { only } = parseArgs(process.argv.slice(2));
  const fundamentalsCourse = await prisma.course.findUnique({
    where: { slug: "rust-fundamentals" },
    select: { id: true, isPublished: true },
  });
  const beyondBasicsCourse = await prisma.course.findUnique({
    where: { slug: "rust-beyond-basics" },
    select: { id: true, isPublished: true },
  });

  if (!fundamentalsCourse || !beyondBasicsCourse) {
    throw new Error(
      'Expected both "rust-fundamentals" and "rust-beyond-basics" courses. Run `npx tsx prisma/seed.ts` first.',
    );
  }

  const [beginnerCount, beyondBasicsCount] = await Promise.all([
    prisma.lesson.count({
      where: { module: { courseId: fundamentalsCourse.id } },
    }),
    prisma.lesson.count({
      where: { module: { courseId: beyondBasicsCourse.id } },
    }),
  ]);
  if (beginnerCount !== 12 || beyondBasicsCount !== 64) {
    throw new Error(
      `Expected 12 beginner lessons and 64 later lessons; found ${beginnerCount} and ${beyondBasicsCount}.`,
    );
  }
  if (!fundamentalsCourse.isPublished || beyondBasicsCourse.isPublished) {
    throw new Error(
      "Rust Fundamentals must be published and Rust Beyond Basics must remain unpublished.",
    );
  }

  const lessons = await prisma.lesson.findMany({
    where: {
      slug: { in: ALL_CHALLENGE_SPECS.map((spec) => spec.slug) },
    },
    include: { module: { select: { course: { select: { slug: true } } } } },
    orderBy: { orderIndex: "asc" },
  });
  const failures: Failure[] = [];

  if (lessons.length !== EXPECTED_LESSON_COUNT) {
    throw new Error(
      `Expected ${EXPECTED_LESSON_COUNT} seeded lessons, found ${lessons.length}. Run \`npx tsx prisma/seed.ts\` first.`,
    );
  }

  const expectedOrders = Array.from(
    { length: EXPECTED_LESSON_COUNT },
    (_, index) => index + 1,
  );
  const actualOrders = lessons.map((lesson) => lesson.orderIndex);
  if (actualOrders.join(",") !== expectedOrders.join(",")) {
    throw new Error(
      `Lesson order is not 1..${EXPECTED_LESSON_COUNT}: ${actualOrders.join(",")}`,
    );
  }

  const specBySlug = new Map(
    ALL_CHALLENGE_SPECS.map((spec) => [spec.slug, spec]),
  );
  const runnable: Runnable[] = [];

  for (const lesson of lessons) {
    const spec = specBySlug.get(lesson.slug);
    if (!spec) {
      failures.push({
        number: lesson.orderIndex,
        slug: lesson.slug,
        details: "No authored challenge spec exists for this lesson.",
      });
      continue;
    }

    const problems: string[] = [];
    const expectedCourse =
      spec.number <= 12 ? "rust-fundamentals" : "rust-beyond-basics";
    if (lesson.module.course.slug !== expectedCourse) {
      problems.push(`belongs to ${lesson.module.course.slug}, expected ${expectedCourse}`);
    }
    if (lesson.title !== spec.title) problems.push("title does not match the authored spec");
    if (lesson.contentMarkdown !== spec.promptMarkdown) {
      problems.push("prompt does not match the authored spec");
    }
    if (lesson.starterCode !== spec.starterCode) {
      problems.push("starter code does not match the authored spec");
    }
    if (lesson.solutionCode !== spec.solutionCode) {
      problems.push("solution code does not match the authored spec");
    }
    if (lesson.testHarnessCode !== spec.testHarnessCode) {
      problems.push("test harness does not match the authored spec");
    }
    if (lesson.starterCode.trim() === "") problems.push("starterCode is empty");
    if (lesson.solutionCode.trim() === "") problems.push("solutionCode is empty");
    if (lesson.solutionCode.includes("todo!()")) {
      problems.push("solution contains todo!()");
    }
    if (lesson.expectedOutput !== spec.expectedOutput) {
      problems.push("expected output does not match the authored spec");
    }

    if (spec.expectedOutput !== null) {
      if (lesson.testHarnessCode !== "") {
        problems.push("output-based lesson unexpectedly has a test harness");
      }
      if (!/\bfn\s+main\s*\(/.test(lesson.solutionCode)) {
        problems.push("output-based solution has no fn main()");
      }
    } else {
      if (lesson.testHarnessCode.trim() === "") {
        problems.push("testHarnessCode is empty");
      }
      if (!lesson.testHarnessCode.includes("#[test]")) {
        problems.push("testHarnessCode contains no tests");
      }
    }

    if (problems.length > 0) {
      failures.push({
        number: lesson.orderIndex,
        slug: lesson.slug,
        details: problems.join("; "),
      });
      console.error(
        `  [structural] lesson ${lesson.orderIndex} (${lesson.slug}): ${problems.join("; ")}`,
      );
      continue;
    }

    runnable.push({
      number: lesson.orderIndex,
      slug: lesson.slug,
      code:
        spec.expectedOutput === null
          ? `${lesson.solutionCode}\n${lesson.testHarnessCode}`
          : lesson.solutionCode,
      expectedOutput: spec.expectedOutput,
    });
  }

  const selected = only ? runnable.filter((item) => only.includes(item.number)) : runnable;
  console.log(
    `Running ${selected.length} solution checks through the Rust Playground...`,
  );

  let passed = 0;
  for (const item of selected) {
    const outputBased = item.expectedOutput !== null;
    let result;
    try {
      result = await executeRustCode(
        item.code,
        !outputBased,
        DEFAULT_RUNNER_OPTIONS,
      );
    } catch (error) {
      const details = error instanceof Error ? error.message : String(error);
      failures.push({
        number: item.number,
        slug: item.slug,
        details: `runner error: ${details}`,
      });
      console.error(
        `  [runner]    lesson ${item.number} (${item.slug}): ${details}`,
      );
      continue;
    }

    if (outputBased) {
      if (!result.success || !matchesExpectedOutput(result.stdout, item.expectedOutput ?? "")) {
        const details = !result.success
          ? result.stderr || result.exitDetail || "program did not execute successfully"
          : `expected ${JSON.stringify(item.expectedOutput)}, received ${JSON.stringify(result.stdout)}`;
        failures.push({ number: item.number, slug: item.slug, details });
        console.error(
          `  [failed]    lesson ${item.number} (${item.slug}): ${details.slice(0, 500)}`,
        );
      } else {
        passed += 1;
        console.log(
          `  [ok]          lesson ${item.number} (${item.slug}) — expected output matched`,
        );
      }
      continue;
    }

    const counts = countTestResults(result.tests);
    if (result.tests.length === 0) {
      failures.push({
        number: item.number,
        slug: item.slug,
        details: "no tests were executed",
      });
      console.error(`  [no tests]  lesson ${item.number} (${item.slug})`);
    } else if (!didAllTestsPass(result.tests) || !result.success) {
      const failing = result.tests
        .filter((test) => test.status !== "passed")
        .map((test) => `${test.name}: ${test.status}`);
      const details =
        failing.length > 0
          ? failing.join("; ")
          : result.stderr || result.exitDetail || "compilation or execution failed";
      failures.push({ number: item.number, slug: item.slug, details });
      console.error(
        `  [failed]    lesson ${item.number} (${item.slug}): ${details.slice(0, 500)}`,
      );
    } else {
      passed += 1;
      console.log(
        `  [ok]          lesson ${item.number} (${item.slug}) — ${counts.passed} test(s) passed`,
      );
    }
  }

  if (failures.length > 0) {
    console.error(`\n${failures.length} lesson(s) failed verification:`);
    for (const failure of failures) {
      console.error(
        `  lesson ${failure.number} (${failure.slug}): ${failure.details}`,
      );
    }
    throw new Error("Rust Fundamentals verification failed.");
  }

  console.log(
    `\nAll ${selected.length} selected challenge(s) passed (${passed} verified this run).`,
  );
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
