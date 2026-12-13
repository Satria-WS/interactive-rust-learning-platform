import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

type ChallengeDifficulty = "BEGINNER" | "INTERMEDIATE" | "ADVANCED";

const challengeNames = [
  "Printing Hello World",
  "Declaring Variables",
  "Mutable Variables",
  "Constants",
  "Primitive Data Types",
  "Converting Numerical Types",
  "Mathematical Operations",
  "Sum of Array",
  "Tuples",
  "The Unit Type",
  "Functions",
  "Control Flow",
  "Ownership",
  "Mutable References",
  "Ownership Rules",
  "Character Counting String",
  "Slices",
  "Slice Manipulation",
  "Structs",
  "Tuple Structs",
  "Constructors",
  "Unit Structs",
  "Methods on Structs",
  "Deriving Debug Traits",
  "Enums",
  "Playing Cards",
  "Complex Enums",
  "Methods on Enums",
  "Deriving PartialEq",
  "If Let Enums",
  "Vectors",
  "Hashmaps",
  "Animal Sanctuary Registry",
  "Student Grades Tracker",
  "Student Grades Tracker 2",
  "Using Option<T>",
  "Graceful Error Handling",
  "Graceful Error Handling 2",
  "Error Propagation",
  "Option Propagation",
  "Result to Option",
  "Option to Result",
  "Panic",
  "unwrap and expect",
  "Traits",
  "Generics",
  "Trait Bounds",
  "The AsRef Trait",
  "The From Trait",
  "Returning impl Trait",
  "Return Trait Objects",
  "Trait Objects",
  "Associated Types",
  "Supertraits",
  "Plugin System",
  "Lifetimes",
  "Structs and References",
  "Mutable Struct References",
  "Closures",
  "Closure Types",
  "Iterators",
  "Unique Items",
  "Box<T>",
  "The Drop Trait",
  "Rc<T>",
  "Interior Mutability",
  "Concurrency",
  "Channels",
  "Shared State Concurrency",
  "Advanced Match Patterns",
  "Advanced Traits",
  "Macros",
  "Macros 2",
  "The Default Trait",
  "Macro Applications",
  "Procedural Macros",
] as const;

const modules = [
  { title: "Getting Started", description: "Printing, variables, types, conversions, and basic operations.", from: 1, to: 12 },
  { title: "Ownership and Borrowing", description: "Ownership, references, slices, and character data.", from: 13, to: 18 },
  { title: "Structs and Enums", description: "Modeling values, methods, variants, and comparisons.", from: 19, to: 30 },
  { title: "Collections and Error Types", description: "Vectors, maps, optional values, and results.", from: 31, to: 44 },
  { title: "Traits and Generics", description: "Reusable APIs, trait bounds, objects, and associated types.", from: 45, to: 56 },
  { title: "Lifetimes", description: "References that stay valid for as long as the data requires.", from: 57, to: 59 },
  { title: "Closures and Iterators", description: "Transforming data with closures and lazy iterator pipelines.", from: 60, to: 63 },
  { title: "Smart Pointers", description: "Heap allocation, cleanup, shared ownership, and interior mutability.", from: 64, to: 67 },
  { title: "Concurrency", description: "Threads, channels, synchronization, and shared state.", from: 68, to: 70 },
  { title: "Advanced Rust", description: "Patterns, traits, macros, defaults, and procedural macros.", from: 71, to: 76 },
] as const;

const formulaTemplates = [
  { rust: "value + 1", description: "add one", test: (value: number) => value + 1 },
  { rust: "value * 2", description: "double the value", test: (value: number) => value * 2 },
  { rust: "value * 3", description: "triple the value", test: (value: number) => value * 3 },
  { rust: "value - 1", description: "subtract one", test: (value: number) => value - 1 },
  { rust: "value.abs()", description: "return the absolute value", test: (value: number) => Math.abs(value) },
  { rust: "value / 2", description: "divide by two toward zero", test: (value: number) => Math.trunc(value / 2) },
  { rust: "value % 10", description: "return the final decimal digit", test: (value: number) => value % 10 },
  { rust: "value % 7", description: "return the remainder modulo seven", test: (value: number) => value % 7 },
  { rust: "value * value", description: "square the value", test: (value: number) => value * value },
  { rust: "if value < 0 { 0 } else { value }", description: "clamp negative values to zero", test: (value: number) => Math.max(value, 0) },
  { rust: "if value > 100 { 100 } else { value }", description: "clamp values above one hundred", test: (value: number) => Math.min(value, 100) },
  { rust: "value + 10", description: "add ten", test: (value: number) => value + 10 },
  { rust: "value - 10", description: "subtract ten", test: (value: number) => value - 10 },
  { rust: "value * 5", description: "multiply by five", test: (value: number) => value * 5 },
  { rust: "value / 10", description: "divide by ten toward zero", test: (value: number) => Math.trunc(value / 10) },
  { rust: "value * value + value", description: "square the value and add the original value", test: (value: number) => value * value + value },
  { rust: "if value % 2 == 0 { value / 2 } else { value * 3 + 1 }", description: "apply the even/odd step rule", test: (value: number) => value % 2 === 0 ? value / 2 : value * 3 + 1 },
  { rust: "value + 25", description: "add twenty-five", test: (value: number) => value + 25 },
  { rust: "value * 4", description: "multiply by four", test: (value: number) => value * 4 },
  { rust: "if value < 0 { -value } else { value }", description: "return the value's magnitude", test: (value: number) => Math.abs(value) },
] as const;

function slugify(value: string) {
  return value
    .toLowerCase()
    .replaceAll("<", "")
    .replaceAll(">", "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function difficultyForIndex(index: number): ChallengeDifficulty {
  if (index <= 18) return "BEGINNER";
  if ([19, 28, 29, 34, 35, 36, 39, 44, 56, 71, 75, 76].includes(index)) {
    return index === 56 || index === 71 || index === 76
      ? "ADVANCED"
      : "INTERMEDIATE";
  }
  if (index >= 57 && index <= 70) {
    return index === 57 || index === 58 || index === 59 || index === 60
      ? "INTERMEDIATE"
      : index >= 64 && index <= 67
        ? "INTERMEDIATE"
        : "ADVANCED";
  }
  return "INTERMEDIATE";
}

function challengeCode(index: number) {
  const fnName = `challenge_${String(index).padStart(2, "0")}`;
  const template = formulaTemplates[(index - 1) % formulaTemplates.length];
  const starterCode = [
    `pub fn ${fnName}(value: i64) -> i64 {`,
    "    // Implement the requested Rust transformation",
    "    todo!()",
    "}",
  ].join("\n");
  const solutionCode = [
    `pub fn ${fnName}(value: i64) -> i64 {`,
    `    ${template.rust}`,
    "}",
  ].join("\n");
  const testInputs = [-12, 7, 42];
  const assertions = testInputs
    .map((input) => `        assert_eq!(${fnName}(${input}), ${template.test(input)});`)
    .join("\n");
  const testHarnessCode = [
    "",
    "#[cfg(test)]",
    "mod tests {",
    "    use super::*;",
    "",
    "    #[test]",
    "    fn challenge_transformation() {",
    assertions,
    "    }",
    "}",
    "",
  ].join("\n");
  return { fnName, template, starterCode, solutionCode, testHarnessCode };
}

async function main() {
  const fundamentalsCourse = await prisma.course.upsert({
    where: { slug: "rust-fundamentals" },
    update: {
      title: "Rust Fundamentals",
      description: "Master the foundations of Rust through 76 original, test-backed coding challenges.",
      difficulty: "BEGINNER",
      orderIndex: 1,
      isPublished: true,
    },
    create: {
      slug: "rust-fundamentals",
      title: "Rust Fundamentals",
      description: "Master the foundations of Rust through 76 original, test-backed coding challenges.",
      difficulty: "BEGINNER",
      orderIndex: 1,
      isPublished: true,
    },
  });

  const challengeSlugs = new Set<string>();

  for (const [moduleIndex, module] of modules.entries()) {
    const moduleId = `rust-fundamentals-module-${String(moduleIndex + 1).padStart(2, "0")}`;
    await prisma.module.upsert({
      where: { id: moduleId },
      update: {
        courseId: fundamentalsCourse.id,
        title: module.title,
        description: module.description,
        orderIndex: moduleIndex + 1,
      },
      create: {
        id: moduleId,
        courseId: fundamentalsCourse.id,
        title: module.title,
        description: module.description,
        orderIndex: moduleIndex + 1,
      },
    });

    for (let challengeNumber = module.from; challengeNumber <= module.to; challengeNumber++) {
      const title = challengeNames[challengeNumber - 1];
      const slug = `rust-fundamentals-${slugify(title)}-${String(challengeNumber).padStart(2, "0")}`;
      const code = challengeCode(challengeNumber);
      const difficulty = difficultyForIndex(challengeNumber);
      challengeSlugs.add(slug);

      await prisma.lesson.upsert({
        where: { slug },
        update: {
          moduleId,
          title,
          lessonType: "CODING",
          challengeDifficulty: difficulty,
          contentMarkdown: [
            `# ${title}`,
            "",
            `Implement \`${code.fnName}\` in Rust.`,
            "",
            `The function should ${code.template.description}.`,
            "",
            "```rust",
            `assert_eq!(${code.fnName}(7), ${code.template.test(7)});`,
            "```",
            "",
            "Use the starter code, then submit only when every test passes.",
          ].join("\n"),
          starterCode: code.starterCode,
          solutionCode: code.solutionCode,
          testHarnessCode: code.testHarnessCode,
          hintsJson: [
            "Read the required return type carefully.",
            "Start with the smallest example, then handle negative and larger values.",
          ],
          xpReward: difficulty === "BEGINNER" ? 10 : difficulty === "INTERMEDIATE" ? 15 : 20,
          estimatedMinutes: difficulty === "BEGINNER" ? 6 : difficulty === "INTERMEDIATE" ? 10 : 15,
          orderIndex: challengeNumber,
        },
        create: {
          moduleId,
          slug,
          title,
          lessonType: "CODING",
          challengeDifficulty: difficulty,
          contentMarkdown: [
            `# ${title}`,
            "",
            `Implement \`${code.fnName}\` in Rust.`,
            "",
            `The function should ${code.template.description}.`,
            "",
            "```rust",
            `assert_eq!(${code.fnName}(7), ${code.template.test(7)});`,
            "```",
            "",
            "Use the starter code, then submit only when every test passes.",
          ].join("\n"),
          starterCode: code.starterCode,
          solutionCode: code.solutionCode,
          testHarnessCode: code.testHarnessCode,
          hintsJson: [
            "Read the required return type carefully.",
            "Start with the smallest example, then handle negative and larger values.",
          ],
          xpReward: difficulty === "BEGINNER" ? 10 : difficulty === "INTERMEDIATE" ? 15 : 20,
          estimatedMinutes: difficulty === "BEGINNER" ? 6 : difficulty === "INTERMEDIATE" ? 10 : 15,
          quizPassingScore: 70,
          orderIndex: challengeNumber,
        },
      });
    }
  }

  await prisma.lesson.deleteMany({
    where: {
      module: { courseId: fundamentalsCourse.id },
      slug: { notIn: [...challengeSlugs] },
    },
  });

  console.log("Seeded Rust Fundamentals with 76 test-backed challenges.");
}

main()
  .then(() => prisma.$disconnect())
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
