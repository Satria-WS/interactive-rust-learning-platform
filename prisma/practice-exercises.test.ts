import { describe, expect, it } from "vitest";
import { PRACTICE_EXERCISES } from "./practice-exercises";

describe("Rust practice exercise pilot", () => {
  it("contains only the first five exercises with unique slugs", () => {
    expect(PRACTICE_EXERCISES.map((exercise) => exercise.title)).toEqual([
      "Halo Rust",
      "Mencetak Dua Baris",
      "Menggunakan Placeholder {}",
      "Beberapa Placeholder Sekaligus",
      "Komentar Kode",
    ]);
    expect(new Set(PRACTICE_EXERCISES.map((exercise) => exercise.slug)).size).toBe(5);
  });

  it("has main-based starter programs and expected stdout for all exercises", () => {
    for (const [index, exercise] of PRACTICE_EXERCISES.entries()) {
      expect(exercise.promptMarkdown.trim()).not.toBe("");
      expect(exercise.promptMarkdown.startsWith(`[Soal ${index + 1}] ${exercise.title}`)).toBe(true);
      expect(exercise.promptMarkdown).toContain("\nTugas:");
      expect(exercise.promptMarkdown).toContain("\nPetunjuk:");
      expect(exercise.promptMarkdown).toContain("\nKode Awal:");
      const starterBlock = [
        "Kode Awal:",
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
    expect(commentsExercise.starterCode).toContain('println!("Ini harus disembunyikan");');
    expect(commentsExercise.promptMarkdown).toContain("tidak dieksekusi");
    expect(commentsExercise.solutionCode).toContain('// println!("Ini harus disembunyikan");');
    expect(commentsExercise.expectedOutput).toBe("Ini akan muncul\n");
  });
});
