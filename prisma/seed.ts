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
        "# Hello, Rust!\n\nWrite a `main` function that prints `Hello, world!` to the console.",
      starterCode:
        "pub fn main() {\n    // Use the println! macro to print \"Hello, world!\" to the console\n}",
      solutionCode:
        "pub fn main() {\n    println!(\"Hello, world!\");\n}",
      testHarnessCode:
        '\n#[cfg(test)]\nmod tests {\n    #[test]\n    fn main_runs() {\n        main();\n    }\n}\n',
      hintsJson: [
        "Use the println! macro.",
        "Call println! with a string literal: println!(\"Hello, world!\");",
      ],
      xpReward: 10,
      orderIndex: 1,
    },
    create: {
      moduleId: courseModule.id,
      slug: "hello-rust",
      title: "Hello, Rust!",
      lessonType: "CODING",
      contentMarkdown:
        "# Hello, Rust!\n\nWrite a `main` function that prints `Hello, world!` to the console.",
      starterCode:
        "pub fn main() {\n    // Use the println! macro to print \"Hello, world!\" to the console\n}",
      solutionCode:
        "pub fn main() {\n    println!(\"Hello, world!\");\n}",
      testHarnessCode:
        '\n#[cfg(test)]\nmod tests {\n    #[test]\n    fn main_runs() {\n        main();\n    }\n}\n',
      hintsJson: [
        "Use the println! macro.",
        "Call println! with a string literal: println!(\"Hello, world!\");",
      ],
      xpReward: 10,
      orderIndex: 1,
    },
  });

  const ownershipCourse = await prisma.course.upsert({
    where: { slug: "rust-ownership-and-borrowing" },
    update: {
      title: "Rust Ownership & Borrowing",
      description:
        "Understand how Rust moves, borrows, and drops values without a garbage collector.",
      difficulty: "INTERMEDIATE",
      orderIndex: 2,
      isPublished: true,
    },
    create: {
      slug: "rust-ownership-and-borrowing",
      title: "Rust Ownership & Borrowing",
      description:
        "Understand how Rust moves, borrows, and drops values without a garbage collector.",
      difficulty: "INTERMEDIATE",
      orderIndex: 2,
      isPublished: true,
    },
  });

  const ownershipModule = await prisma.module.upsert({
    where: { id: "rust-ownership-module-1" },
    update: {
      courseId: ownershipCourse.id,
      title: "Ownership in practice",
      description: "Rules, moves, and references for everyday Rust code.",
      orderIndex: 1,
    },
    create: {
      id: "rust-ownership-module-1",
      courseId: ownershipCourse.id,
      title: "Ownership in practice",
      description: "Rules, moves, and references for everyday Rust code.",
      orderIndex: 1,
    },
  });

  await prisma.lesson.upsert({
    where: { slug: "ownership-rules" },
    update: {
      moduleId: ownershipModule.id,
      title: "The Ownership Rules",
      lessonType: "ARTICLE",
      contentMarkdown: [
        "# Ownership in Rust",
        "",
        "Rust manages memory with **ownership** instead of a garbage collector. Every value has exactly one owner, and the owner frees the value when it goes out of scope.",
        "",
        "## The three ownership rules",
        "",
        "1. Each value has a single owner.",
        "2. There can only be one owner at a time.",
        "3. When the owner goes out of scope, the value is dropped.",
        "",
        "## Borrowing",
        "",
        "Instead of moving a value into a function, you can lend it with a reference. A shared borrow (`&T`) lets you read the value, while a mutable borrow (`&mut T`) lets you change it.",
        "",
        "```rust",
        "fn main() {",
        '    let name = String::from("Ferris");',
        "    greet(&name);",
        '    println!("{name}");',
        "}",
        "",
        "fn greet(name: &str) {",
        '    println!("Hello, {name}!");',
        "}",
        "```",
        "",
        "The call to `greet` borrows `name`; ownership stays with `main`, so `println!` can still use it afterwards.",
      ].join("\n"),
      starterCode: "",
      solutionCode: "",
      testHarnessCode: "",
      hintsJson: [],
      xpReward: 10,
      estimatedMinutes: 8,
      orderIndex: 1,
    },
    create: {
      moduleId: ownershipModule.id,
      slug: "ownership-rules",
      title: "The Ownership Rules",
      lessonType: "ARTICLE",
      contentMarkdown: [
        "# Ownership in Rust",
        "",
        "Rust manages memory with **ownership** instead of a garbage collector. Every value has exactly one owner, and the owner frees the value when it goes out of scope.",
        "",
        "## The three ownership rules",
        "",
        "1. Each value has a single owner.",
        "2. There can only be one owner at a time.",
        "3. When the owner goes out of scope, the value is dropped.",
        "",
        "## Borrowing",
        "",
        "Instead of moving a value into a function, you can lend it with a reference. A shared borrow (`&T`) lets you read the value, while a mutable borrow (`&mut T`) lets you change it.",
        "",
        "```rust",
        "fn main() {",
        '    let name = String::from("Ferris");',
        "    greet(&name);",
        '    println!("{name}");',
        "}",
        "",
        "fn greet(name: &str) {",
        '    println!("Hello, {name}!");',
        "}",
        "```",
        "",
        "The call to `greet` borrows `name`; ownership stays with `main`, so `println!` can still use it afterwards.",
      ].join("\n"),
      starterCode: "",
      solutionCode: "",
      testHarnessCode: "",
      hintsJson: [],
      xpReward: 10,
      estimatedMinutes: 8,
      orderIndex: 1,
    },
  });

  await prisma.lesson.upsert({
    where: { slug: "borrow-word-count" },
    update: {
      moduleId: ownershipModule.id,
      title: "Count the Words",
      lessonType: "CODING",
      contentMarkdown: [
        "# Count the words",
        "",
        "Write a function `word_count` that returns how many whitespace-separated words a string contains.",
        "",
        "```rust",
        'assert_eq!(word_count("Rust makes systems programming fun"), 5);',
        "```",
        "",
        "## Hints",
        "",
        "- `str::split_whitespace` splits on any amount of whitespace.",
        "- An empty string has zero words.",
      ].join("\n"),
      starterCode:
        "pub fn word_count(text: &str) -> usize {\n    // Count the words in `text`\n    todo!()\n}",
      solutionCode:
        "pub fn word_count(text: &str) -> usize {\n    text.split_whitespace().count()\n}",
      testHarnessCode: [
        "",
        "#[cfg(test)]",
        "mod tests {",
        "    use super::*;",
        "",
        "    #[test]",
        "    fn counts_words() {",
        '        assert_eq!(word_count("Rust makes systems programming fun"), 5);',
        "    }",
        "",
        "    #[test]",
        "    fn handles_empty_text() {",
        '        assert_eq!(word_count(""), 0);',
        "    }",
        "",
        "    #[test]",
        "    fn ignores_extra_whitespace() {",
        '        assert_eq!(word_count("  ownership   and   borrowing  "), 3);',
        "    }",
        "}",
        "",
      ].join("\n"),
      hintsJson: [
        "`split_whitespace` already ignores leading, trailing, and repeated spaces.",
        "Chain `.count()` to turn the iterator into a number.",
      ],
      xpReward: 15,
      estimatedMinutes: 10,
      orderIndex: 2,
    },
    create: {
      moduleId: ownershipModule.id,
      slug: "borrow-word-count",
      title: "Count the Words",
      lessonType: "CODING",
      contentMarkdown: [
        "# Count the words",
        "",
        "Write a function `word_count` that returns how many whitespace-separated words a string contains.",
        "",
        "```rust",
        'assert_eq!(word_count("Rust makes systems programming fun"), 5);',
        "```",
        "",
        "## Hints",
        "",
        "- `str::split_whitespace` splits on any amount of whitespace.",
        "- An empty string has zero words.",
      ].join("\n"),
      starterCode:
        "pub fn word_count(text: &str) -> usize {\n    // Count the words in `text`\n    todo!()\n}",
      solutionCode:
        "pub fn word_count(text: &str) -> usize {\n    text.split_whitespace().count()\n}",
      testHarnessCode: [
        "",
        "#[cfg(test)]",
        "mod tests {",
        "    use super::*;",
        "",
        "    #[test]",
        "    fn counts_words() {",
        '        assert_eq!(word_count("Rust makes systems programming fun"), 5);',
        "    }",
        "",
        "    #[test]",
        "    fn handles_empty_text() {",
        '        assert_eq!(word_count(""), 0);',
        "    }",
        "",
        "    #[test]",
        "    fn ignores_extra_whitespace() {",
        '        assert_eq!(word_count("  ownership   and   borrowing  "), 3);',
        "    }",
        "}",
        "",
      ].join("\n"),
      hintsJson: [
        "`split_whitespace` already ignores leading, trailing, and repeated spaces.",
        "Chain `.count()` to turn the iterator into a number.",
      ],
      xpReward: 15,
      estimatedMinutes: 10,
      orderIndex: 2,
    },
  });

  const concurrencyCourse = await prisma.course.upsert({
    where: { slug: "rust-concurrency" },
    update: {
      title: "Rust Concurrency",
      description:
        "Use threads and channels to run Rust code in parallel without data races.",
      difficulty: "ADVANCED",
      orderIndex: 3,
      isPublished: true,
    },
    create: {
      slug: "rust-concurrency",
      title: "Rust Concurrency",
      description:
        "Use threads and channels to run Rust code in parallel without data races.",
      difficulty: "ADVANCED",
      orderIndex: 3,
      isPublished: true,
    },
  });

  const concurrencyModule = await prisma.module.upsert({
    where: { id: "rust-concurrency-module-1" },
    update: {
      courseId: concurrencyCourse.id,
      title: "Threads and channels",
      description: "Spawn work and pass results safely between threads.",
      orderIndex: 1,
    },
    create: {
      id: "rust-concurrency-module-1",
      courseId: concurrencyCourse.id,
      title: "Threads and channels",
      description: "Spawn work and pass results safely between threads.",
      orderIndex: 1,
    },
  });

  await prisma.lesson.upsert({
    where: { slug: "threads-and-channels" },
    update: {
      moduleId: concurrencyModule.id,
      title: "Threads and Channels",
      lessonType: "ARTICLE",
      contentMarkdown: [
        "# Threads and channels",
        "",
        "Rust's standard library gives you two building blocks for concurrency:",
        "",
        "- `std::thread::spawn` runs a closure on a new OS thread.",
        "- `std::sync::mpsc::channel` sends messages between threads.",
        "",
        "```rust",
        "use std::sync::mpsc;",
        "use std::thread;",
        "",
        "fn main() {",
        "    let (sender, receiver) = mpsc::channel();",
        "",
        "    thread::spawn(move || {",
        "        sender.send(42).unwrap();",
        "    });",
        "",
        '    println!("Received: {}", receiver.recv().unwrap());',
        "}",
        "```",
        "",
        "The `move` keyword moves the sender into the thread. When every sender is dropped, the receiver's `recv()` returns an error, which lets the main thread know the workers are finished.",
      ].join("\n"),
      starterCode: "",
      solutionCode: "",
      testHarnessCode: "",
      hintsJson: [],
      xpReward: 10,
      estimatedMinutes: 8,
      orderIndex: 1,
    },
    create: {
      moduleId: concurrencyModule.id,
      slug: "threads-and-channels",
      title: "Threads and Channels",
      lessonType: "ARTICLE",
      contentMarkdown: [
        "# Threads and channels",
        "",
        "Rust's standard library gives you two building blocks for concurrency:",
        "",
        "- `std::thread::spawn` runs a closure on a new OS thread.",
        "- `std::sync::mpsc::channel` sends messages between threads.",
        "",
        "```rust",
        "use std::sync::mpsc;",
        "use std::thread;",
        "",
        "fn main() {",
        "    let (sender, receiver) = mpsc::channel();",
        "",
        "    thread::spawn(move || {",
        "        sender.send(42).unwrap();",
        "    });",
        "",
        '    println!("Received: {}", receiver.recv().unwrap());',
        "}",
        "```",
        "",
        "The `move` keyword moves the sender into the thread. When every sender is dropped, the receiver's `recv()` returns an error, which lets the main thread know the workers are finished.",
      ].join("\n"),
      starterCode: "",
      solutionCode: "",
      testHarnessCode: "",
      hintsJson: [],
      xpReward: 10,
      estimatedMinutes: 8,
      orderIndex: 1,
    },
  });

  await prisma.lesson.upsert({
    where: { slug: "parallel-sum" },
    update: {
      moduleId: concurrencyModule.id,
      title: "Parallel Sum",
      lessonType: "CODING",
      contentMarkdown: [
        "# Parallel sum",
        "",
        "Write `parallel_sum` that adds up a `Vec<i64>` by splitting the work across two threads.",
        "",
        "- Split the vector in half.",
        "- Sum the left half on a spawned thread.",
        "- Sum the right half on the current thread.",
        "- Join the thread and return the total.",
        "",
        "`parallel_sum(vec![])` should return `0`.",
      ].join("\n"),
      starterCode:
        "pub fn parallel_sum(values: Vec<i64>) -> i64 {\n    // Split the work across two threads\n    todo!()\n}",
      solutionCode: [
        "use std::thread;",
        "",
        "pub fn parallel_sum(values: Vec<i64>) -> i64 {",
        "    let mid = values.len() / 2;",
        "    let (left, right) = values.split_at(mid);",
        "",
        "    let left = left.to_vec();",
        "    let left_handle = thread::spawn(move || left.into_iter().sum::<i64>());",
        "    let right_sum: i64 = right.iter().sum();",
        "",
        "    left_handle.join().unwrap() + right_sum",
        "}",
      ].join("\n"),
      testHarnessCode: [
        "",
        "#[cfg(test)]",
        "mod tests {",
        "    use super::*;",
        "",
        "    #[test]",
        "    fn sums_even_length() {",
        "        assert_eq!(parallel_sum(vec![1, 2, 3, 4]), 10);",
        "    }",
        "",
        "    #[test]",
        "    fn sums_odd_length() {",
        "        assert_eq!(parallel_sum(vec![10, -2, 7]), 15);",
        "    }",
        "",
        "    #[test]",
        "    fn sums_empty() {",
        "        assert_eq!(parallel_sum(vec![]), 0);",
        "    }",
        "}",
        "",
      ].join("\n"),
      hintsJson: [
        "Use `split_at` to borrow both halves of the vector before spawning.",
        "`thread::spawn` needs a `move` closure that owns its data.",
      ],
      xpReward: 20,
      estimatedMinutes: 12,
      orderIndex: 2,
    },
    create: {
      moduleId: concurrencyModule.id,
      slug: "parallel-sum",
      title: "Parallel Sum",
      lessonType: "CODING",
      contentMarkdown: [
        "# Parallel sum",
        "",
        "Write `parallel_sum` that adds up a `Vec<i64>` by splitting the work across two threads.",
        "",
        "- Split the vector in half.",
        "- Sum the left half on a spawned thread.",
        "- Sum the right half on the current thread.",
        "- Join the thread and return the total.",
        "",
        "`parallel_sum(vec![])` should return `0`.",
      ].join("\n"),
      starterCode:
        "pub fn parallel_sum(values: Vec<i64>) -> i64 {\n    // Split the work across two threads\n    todo!()\n}",
      solutionCode: [
        "use std::thread;",
        "",
        "pub fn parallel_sum(values: Vec<i64>) -> i64 {",
        "    let mid = values.len() / 2;",
        "    let (left, right) = values.split_at(mid);",
        "",
        "    let left = left.to_vec();",
        "    let left_handle = thread::spawn(move || left.into_iter().sum::<i64>());",
        "    let right_sum: i64 = right.iter().sum();",
        "",
        "    left_handle.join().unwrap() + right_sum",
        "}",
      ].join("\n"),
      testHarnessCode: [
        "",
        "#[cfg(test)]",
        "mod tests {",
        "    use super::*;",
        "",
        "    #[test]",
        "    fn sums_even_length() {",
        "        assert_eq!(parallel_sum(vec![1, 2, 3, 4]), 10);",
        "    }",
        "",
        "    #[test]",
        "    fn sums_odd_length() {",
        "        assert_eq!(parallel_sum(vec![10, -2, 7]), 15);",
        "    }",
        "",
        "    #[test]",
        "    fn sums_empty() {",
        "        assert_eq!(parallel_sum(vec![]), 0);",
        "    }",
        "}",
        "",
      ].join("\n"),
      hintsJson: [
        "Use `split_at` to borrow both halves of the vector before spawning.",
        "`thread::spawn` needs a `move` closure that owns its data.",
      ],
      xpReward: 20,
      estimatedMinutes: 12,
      orderIndex: 2,
    },
  });

  const rustDeveloperPath = await prisma.learningPath.upsert({
    where: { slug: "rust-developer" },
    update: {
      title: "Rust Developer",
      description:
        "A guided route from Rust fundamentals through ownership and concurrency — the core skills a Rust developer uses every day.",
      difficulty: "INTERMEDIATE",
      orderIndex: 1,
      isPublished: true,
    },
    create: {
      slug: "rust-developer",
      title: "Rust Developer",
      description:
        "A guided route from Rust fundamentals through ownership and concurrency — the core skills a Rust developer uses every day.",
      difficulty: "INTERMEDIATE",
      orderIndex: 1,
      isPublished: true,
    },
  });

  const pathCourseSlugs = [
    "rust-fundamentals",
    "rust-ownership-and-borrowing",
    "rust-concurrency",
  ];
  const pathCourses = await prisma.course.findMany({
    where: { slug: { in: pathCourseSlugs } },
    select: { id: true, slug: true },
  });
  const courseIdBySlug = new Map(
    pathCourses.map((course) => [course.slug, course.id]),
  );

  for (const [index, courseSlug] of pathCourseSlugs.entries()) {
    const courseId = courseIdBySlug.get(courseSlug);
    if (!courseId) {
      throw new Error(
        `Course "${courseSlug}" must exist before seeding the Rust Developer path.`,
      );
    }

    await prisma.pathCourse.upsert({
      where: {
        pathId_courseId: { pathId: rustDeveloperPath.id, courseId },
      },
      update: { orderIndex: index + 1 },
      create: {
        pathId: rustDeveloperPath.id,
        courseId,
        orderIndex: index + 1,
      },
    });
  }

  await prisma.pathCourse.deleteMany({
    where: {
      pathId: rustDeveloperPath.id,
      courseId: { notIn: [...courseIdBySlug.values()] },
    },
  });

  console.log("Seeded the Rust Developer learning path.");
}

main()
  .then(() => prisma.$disconnect())
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
