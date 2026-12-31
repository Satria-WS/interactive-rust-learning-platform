import { describe, expect, it } from "vitest";
import { PRACTICE_EXERCISES } from "./practice-exercises";
import { PRACTICE_MODULES } from "./practice-exercises/modules";

describe("Rust practice exercises", () => {
  it("contains the first one hundred exercises in order with unique slugs", () => {
    expect(PRACTICE_EXERCISES.map((exercise) => exercise.title)).toEqual([
      "Hello Rust",
      "Print Two Lines",
      "Formatting with a Single Placeholder",
      "Formatting with Multiple Placeholders",
      "Commenting Out a Line",
      "Immutable Variable Binding",
      "Integer Variable Binding",
      "Fixing a Mutability Error",
      "Mutating a Variable's Value",
      "Basic Variable Shadowing",
      "Changing a Variable's Type with Shadowing",
      "Declaring a Constant",
      "Numeric Literals with Underscores",
      "Appending to a String with push_str",
      "Debug-Formatting a Tuple",
      "Signed Integer (i32)",
      "Unsigned Integer (u32)",
      "Floating Point Number (f64)",
      "Boolean Values (bool)",
      "Character Values (char)",
      "Addition and Subtraction",
      "Multiplication and Integer Division",
      "Remainder (Modulo)",
      "Type Casting",
      "Greater-Than Comparison",
      "Not-Equal Comparison",
      "Logical AND",
      "Logical OR",
      "Logical NOT",
      "Parse a String to a Number",
      "Basic if Statement",
      "Even or Odd with if/else",
      "Chained else if Grading",
      "if as an Expression",
      "loop with break",
      "Returning a Value from loop",
      "while Countdown",
      "Exclusive Range 0..5",
      "Inclusive Range 1..=5",
      "Reversed Inclusive Range",
      "continue Skips an Item",
      "Accumulate a Loop Sum",
      "Collect Only Even Numbers",
      "Nested Loops Build Pairs",
      "Labeled Outer Loop Break",
      "A Function with No Parameters",
      "A Square Function",
      "A Function with Two Parameters",
      "Implicit Return Value",
      "Early Return",
      "Triangle Area Function",
      "Composing Functions",
      "Returning a Swapped Tuple",
      "Even-Number Predicate",
      "Block Expression",
      "Reading a Tuple Index",
      "Destructuring a Tuple",
      "Reading an Array Index",
      "Initializing an Array with Zeros",
      "Array Length with len()",
      "Mutating an Array Item",
      "Taking a Slice",
      "Creating a Vector",
      "Pushing Items onto a Vector",
      "Removing the Last Item with pop",
      "Safe Lookup with get",
      "Mutable Iteration",
      "Checking if a Vector is Empty",
      "Checking Vector Contents",
      "Extending a Vector",
      "Owned String Allocation",
      "Appending to a String",
      "Combining Strings with format!",
      "Cloning a String",
      "Copy Semantics of i32",
      "Immutable Borrowing",
      "Multiple Immutable Borrows",
      "Mutable Borrowing",
      "Non-Lexical Lifetimes",
      "String Slices",
      "Working with &str Parameters",
      "Case Conversion",
      "Defining a Struct",
      "Mutating Struct Fields",
      "Tuple Structs",
      "Struct Methods",
      "Associated Constructors",
      "Defining an Enum",
      "Exhaustive Enum Match",
      "Matching Integers",
      "Enum Variants with Data",
      "Concise Matching with if let",
      "Default Values with unwrap_or",
      "Returning an Option",
      "Handling a Result",
      "Parsing with Result",
      "Error Propagation with ?",
      "HashMap Insert and Lookup",
      "Typed Closures",
      "Discount Calculator Capstone",
    ]);
    expect(new Set(PRACTICE_EXERCISES.map((exercise) => exercise.slug)).size).toBe(100);
  });

  it("has main-based starter programs and expected stdout for all exercises", () => {
    for (const [index, exercise] of PRACTICE_EXERCISES.entries()) {
      expect(exercise.promptMarkdown.trim()).not.toBe("");
      expect(exercise.promptMarkdown.startsWith(`[Exercise ${index + 1}] ${exercise.title}`)).toBe(true);
      expect(exercise.promptMarkdown).toContain("\nTask:");
      expect(exercise.promptMarkdown).toContain("\nHint:");
      expect(exercise.promptMarkdown).toContain("\nStarter Code:");
      const starterBlock = [
        "Starter Code:",
        "",
        "```rust",
        exercise.starterCode,
        "```",
      ].join("\n");
      expect(exercise.promptMarkdown).toContain(starterBlock);
      expect(exercise.starterCode.trim()).not.toBe(exercise.solutionCode.trim());
      expect(exercise.starterCode).toMatch(/^fn main\(\)/);
      expect(exercise.solutionCode).toMatch(/^fn main\(\)/);
      expect(exercise.solutionCode).toContain("println!");
      expect(exercise.expectedOutput.endsWith("\n")).toBe(true);
      expect(exercise.hintsJson.length).toBeGreaterThan(0);
    }
  });

  it("makes Exercise 05 comment out the second print statement", () => {
    const commentsExercise = PRACTICE_EXERCISES[4];
    expect(commentsExercise.starterCode).toContain('println!("This line should be hidden");');
    expect(commentsExercise.promptMarkdown).toContain("Prevent the second line from running");
    expect(commentsExercise.solutionCode).toContain('// println!("This line should be hidden");');
    expect(commentsExercise.expectedOutput).toBe("This line will appear\n");
  });

  it("preserves the reference concepts for Exercises 6–10", () => {
    const [binding, integer, mutability, mutation, shadowing] = PRACTICE_EXERCISES.slice(5, 10);

    expect(binding.promptMarkdown).toContain('variable named `language`');
    expect(binding.solutionCode).toContain('let language = "Rust";');
    expect(binding.expectedOutput).toBe("I am learning Rust\n");

    expect(integer.promptMarkdown).toContain("variable named `year`");
    expect(integer.solutionCode).toContain("let year: i32 = 2026;");
    expect(integer.expectedOutput).toBe("2026\n");

    expect(mutability.promptMarkdown).toContain("Fix the mutability error");
    expect(mutability.starterCode).toContain("let score: i32 = 50;");
    expect(mutability.starterCode).toContain("score = 100;");
    expect(mutability.solutionCode).toContain("let mut score: i32 = 50;");
    expect(mutability.expectedOutput).toBe("100\n");

    expect(mutation.promptMarkdown).toContain("Subtract `15000`");
    expect(mutation.solutionCode).toContain("balance -= 15000;");
    expect(mutation.expectedOutput).toBe("50000\n");

    expect(shadowing.promptMarkdown).toContain("shadow it");
    expect(shadowing.solutionCode).toContain("let x = x + 10;");
    expect(shadowing.expectedOutput).toBe("15\n");
  });

  it("keeps loop exercise starters typed and terminating", () => {
    const returningLoop = PRACTICE_EXERCISES[35].starterCode;
    expect(returningLoop).toContain("if count == 5");
    expect(returningLoop).toContain("break 0;");

    for (const number of [37, 38, 39, 40, 41, 43]) {
      expect(PRACTICE_EXERCISES[number - 1].starterCode).toContain(
        "let mut numbers: Vec<i32> = Vec::new();",
      );
    }

    for (const number of [44, 45]) {
      expect(PRACTICE_EXERCISES[number - 1].starterCode).toContain(
        "let mut pairs: Vec<(i32, i32)> = Vec::new();",
      );
    }
  });

  it("keeps task-specific starters aligned with their expected output", () => {
    expect(PRACTICE_EXERCISES[66].promptMarkdown).toContain("vector");
    expect(PRACTICE_EXERCISES[66].starterCode).toContain("vec![1, 2, 3, 4]");

    expect(PRACTICE_EXERCISES[83].starterCode).toContain('println!("{}", user.age);');
    expect(PRACTICE_EXERCISES[92].starterCode).not.toContain('println!("{:?} {:?}", score, best);');
    expect(PRACTICE_EXERCISES[94].starterCode).not.toContain('println!("{:?}", check_age(15));');
    expect(PRACTICE_EXERCISES[96].starterCode).not.toContain('println!("{:?}", add_ten("25"));');
  });

  it("uses English identifiers in learner-facing early exercises", () => {
    const content = PRACTICE_EXERCISES.slice(5, 13)
      .map((exercise) =>
        [
          exercise.promptMarkdown,
          exercise.starterCode,
          exercise.solutionCode,
          exercise.hintsJson.join("\n"),
        ].join("\n"),
      )
      .join("\n");

    expect(content).not.toMatch(/\b(nilai|poin|teks|populasi|MAX_POIN)\b/i);
  });

  it("uses English for every learner-facing exercise prompt and hint", () => {
    for (const exercise of PRACTICE_EXERCISES) {
      expect(exercise.promptMarkdown).not.toMatch(/\[(Soal|Question)\s+\d+\]|Tugas:|Petunjuk:|Kode Awal:/);
      expect(exercise.hintsJson.join("\n")).not.toMatch(/\b(Tulis|Gunakan|Cetak|Buat|Tambahkan|di dalam|lalu)\b/i);
    }
  });
});

describe("Rust practice module layout", () => {
  it("splits the hundred exercises into eight contiguous themed modules", () => {
    expect(PRACTICE_MODULES).toHaveLength(8);
    expect(new Set(PRACTICE_MODULES.map((module) => module.id)).size).toBe(8);
    expect(PRACTICE_MODULES[0]?.start).toBe(1);
    expect(PRACTICE_MODULES.at(-1)?.end).toBe(PRACTICE_EXERCISES.length);

    for (const [index, module] of PRACTICE_MODULES.entries()) {
      expect(module.title.trim()).not.toBe("");
      expect(module.description.trim()).not.toBe("");
      expect(module.end).toBeGreaterThanOrEqual(module.start);
      if (index > 0) {
        expect(module.start).toBe((PRACTICE_MODULES[index - 1]?.end ?? 0) + 1);
      }
      if (index < PRACTICE_MODULES.length - 1) {
        expect(module.end).toBeLessThan(PRACTICE_EXERCISES.length);
      }
    }
  });

  it("assigns every exercise to exactly one module", () => {
    const covered = PRACTICE_MODULES.flatMap((module) =>
      Array.from(
        { length: module.end - module.start + 1 },
        (_, index) => module.start + index,
      ),
    );

    expect(covered).toHaveLength(PRACTICE_EXERCISES.length);
    expect(new Set(covered).size).toBe(PRACTICE_EXERCISES.length);
    expect(covered).toEqual(
      Array.from({ length: PRACTICE_EXERCISES.length }, (_, index) => index + 1),
    );
  });
});
