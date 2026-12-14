import { describe, expect, it } from "vitest";
import { PRACTICE_EXERCISES } from "./practice-exercises";

describe("Rust practice exercises", () => {
  it("contains the first thirty exercises in order with unique slugs", () => {
    expect(PRACTICE_EXERCISES.map((exercise) => exercise.title)).toEqual([
      "Hello Rust",
      "Print Two Lines",
      "Formatting with a Single Placeholder",
      "Formatting with Multiple Placeholders",
      "Commenting Out a Line",
      "Declaring a Variable with let",
      "Updating a Mutable Variable",
      "Multiplying Numbers",
      "Using an if/else Condition",
      "Counting with a for Loop",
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
    ]);
    expect(new Set(PRACTICE_EXERCISES.map((exercise) => exercise.slug)).size).toBe(30);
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

  it("uses English for every learner-facing exercise prompt and hint", () => {
    for (const exercise of PRACTICE_EXERCISES) {
      expect(exercise.promptMarkdown).not.toMatch(/\[(Soal|Question)\s+\d+\]|Tugas:|Petunjuk:|Kode Awal:/);
      expect(exercise.hintsJson.join("\n")).not.toMatch(/\b(Tulis|Gunakan|Cetak|Buat|Tambahkan|di dalam|lalu)\b/i);
    }
  });
});
