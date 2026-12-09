import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  const course = await prisma.course.upsert({
    where: { slug: "rust-fundamentals" },
    update: {
      title: "Rust Fundamentals",
      description: "Learn Rust from variables and ownership to practical coding exercises.",
      difficulty: "BEGINNER",
      orderIndex: 1,
      isPublished: true,
    },
    create: {
      slug: "rust-fundamentals",
      title: "Rust Fundamentals",
      description: "Learn Rust from variables and ownership to practical coding exercises.",
      difficulty: "BEGINNER",
      orderIndex: 1,
      isPublished: true,
    },
  });

  const courseModule = await prisma.module.upsert({
    where: { id: "rust-fundamentals-module-1" },
    update: {
      courseId: course.id,
      title: "The Rust Basics",
      description: "Variables, functions, and your first Rust program.",
      orderIndex: 1,
    },
    create: {
      id: "rust-fundamentals-module-1",
      courseId: course.id,
      title: "The Rust Basics",
      description: "Variables, functions, and your first Rust program.",
      orderIndex: 1,
    },
  });

  await prisma.lesson.upsert({
    where: { slug: "hello-rust" },
    update: {
      moduleId: courseModule.id,
      title: "Hello, Rust!",
      lessonType: "CODING",
      contentMarkdown:
        "# Hello, Rust!\n\nCreate a function named `greeting` that returns `Hello, Rust!`.",
      starterCode: "pub fn greeting() -> &'static str {\n    // Return a greeting\n}",
      solutionCode: "pub fn greeting() -> &'static str {\n    \"Hello, Rust!\"\n}",
      testHarnessCode:
        '\n#[cfg(test)]\nmod tests {\n    use super::*;\n\n    #[test]\n    fn greeting_is_correct() {\n        assert_eq!(greeting(), "Hello, Rust!");\n    }\n}\n',
      hintsJson: ["The return type is &'static str.", 'Use the string literal "Hello, Rust!".'],
      xpReward: 10,
      orderIndex: 1,
    },
    create: {
      moduleId: courseModule.id,
      slug: "hello-rust",
      title: "Hello, Rust!",
      lessonType: "CODING",
      contentMarkdown:
        "# Hello, Rust!\n\nCreate a function named `greeting` that returns `Hello, Rust!`.",
      starterCode: "pub fn greeting() -> &'static str {\n    // Return a greeting\n}",
      solutionCode: "pub fn greeting() -> &'static str {\n    \"Hello, Rust!\"\n}",
      testHarnessCode:
        '\n#[cfg(test)]\nmod tests {\n    use super::*;\n\n    #[test]\n    fn greeting_is_correct() {\n        assert_eq!(greeting(), "Hello, Rust!");\n    }\n}\n',
      hintsJson: ["The return type is &'static str.", 'Use the string literal "Hello, Rust!".'],
      xpReward: 10,
      orderIndex: 1,
    },
  });
}

main()
  .then(() => prisma.$disconnect())
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
