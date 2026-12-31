import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { ALL_CHALLENGE_SPECS } from "./challenge-specs";
import type { ChallengeSpec } from "./challenge-specs";

const STUDENT_QUERY_FILES = [
  "src/features/curriculum/queries/get-course-by-slug.ts",
  "src/features/curriculum/queries/get-lesson-by-slug.ts",
  "src/features/curriculum/queries/get-quiz-by-lesson-slug.ts",
];

const FORBIDDEN_FIELDS = [
  "solutionCode",
  "testHarnessCode",
  "correctJson",
  "expectedOutput",
  "explanation",
];

function sourceOf(relativePath: string): string {
  return readFileSync(relativePath, "utf8");
}

describe("rust fundamentals challenge specs", () => {
  it("contains exactly 76 challenge specs", () => {
    expect(ALL_CHALLENGE_SPECS).toHaveLength(76);
  });

  it("covers challenge numbers 1 through 76 in order with no gaps", () => {
    const numbers = ALL_CHALLENGE_SPECS.map((spec) => spec.number);
    expect(numbers).toEqual(Array.from({ length: 76 }, (_, index) => index + 1));
  });

  it("has unique slugs that encode the challenge number", () => {
    const slugs = ALL_CHALLENGE_SPECS.map((spec) => spec.slug);
    expect(new Set(slugs).size).toBe(76);
    for (const spec of ALL_CHALLENGE_SPECS) {
      expect(spec.slug).toMatch(/^rust-fundamentals-[a-z0-9-]+-\d{2}$/);
      expect(spec.slug.endsWith(`-${String(spec.number).padStart(2, "0")}`)).toBe(true);
    }
  });

  it("assigns every lesson to a valid module index", () => {
    const moduleIndexes = new Set(ALL_CHALLENGE_SPECS.map((spec) => spec.moduleIndex));
    expect(moduleIndexes.size).toBe(10);
    for (const spec of ALL_CHALLENGE_SPECS) {
      expect(spec.moduleIndex).toBeGreaterThanOrEqual(0);
      expect(spec.moduleIndex).toBeLessThanOrEqual(9);
    }
  });

  it("has complete code and an output or test-harness check for every spec", () => {
    for (const spec of ALL_CHALLENGE_SPECS) {
      expect(spec.promptMarkdown.trim().length).toBeGreaterThan(0);
      expect(spec.starterCode.trim().length).toBeGreaterThan(0);
      expect(spec.solutionCode.trim().length).toBeGreaterThan(0);
      expect(spec.hintsJson.length).toBeGreaterThan(0);
      if (spec.expectedOutput === null) {
        expect(spec.testHarnessCode.trim().length).toBeGreaterThan(0);
      } else {
        expect(spec.testHarnessCode).toBe("");
      }
    }
  });

  it("never leaves todo!() in solutions and never regenerates challenge_XX APIs", () => {
    for (const spec of ALL_CHALLENGE_SPECS) {
      expect(spec.solutionCode).not.toContain("todo!()");
      expect(spec.starterCode).not.toMatch(/\bchallenge_\d{2}\b/);
      expect(spec.solutionCode).not.toMatch(/\bchallenge_\d{2}\b/);
    }
  });

  it("keeps starter code distinct from the finished solution", () => {
    for (const spec of ALL_CHALLENGE_SPECS) {
      expect(spec.starterCode.trim()).not.toBe(spec.solutionCode.trim());
    }
  });

  it("gives every solution a harness-compatible test module", () => {
    for (const spec of ALL_CHALLENGE_SPECS) {
      if (spec.expectedOutput !== null) continue;
      expect(spec.testHarnessCode).toContain("#[cfg(test)]");
      expect(spec.testHarnessCode).toContain("#[test]");
      expect(spec.testHarnessCode).toContain("mod tests");
    }
  });

  it("defines a primary API item in every solution, with unique harness-facing names", () => {
    const itemPattern = /\b(?:pub\s+)?(?:fn|struct|trait|enum|macro_rules!)\s+([A-Za-z_][A-Za-z0-9_]*)/;
    const byModule = new Map<number, Map<string, number>>();
    for (const spec of ALL_CHALLENGE_SPECS) {
      if (spec.expectedOutput !== null) {
        expect(spec.solutionCode).toMatch(/\bfn\s+main\s*\(/);
        continue;
      }
      const match = itemPattern.exec(spec.solutionCode);
      expect(match, `solution ${spec.slug} defines no named fn/struct/trait/enum/macro`).not.toBeNull();
      const name = match![1];
      // Within a module, no two lessons may headline the same item name;
      // lessons compile independently, so cross-module reuse is fine.
      const seen = byModule.get(spec.moduleIndex) ?? new Map<string, number>();
      expect(seen.has(name), `duplicate primary item ${name} in module ${spec.moduleIndex} (${spec.slug})`).toBe(false);
      seen.set(name, spec.number);
      byModule.set(spec.moduleIndex, seen);
    }
  });

  it("starts challenge 1 with a complete beginner println! program", () => {
    const first = ALL_CHALLENGE_SPECS.find((spec) => spec.number === 1);
    expect(first).toBeDefined();
    const spec = first as ChallengeSpec;
    expect(spec.title).toBe("Printing Hello World");
    expect(spec.promptMarkdown.toLowerCase()).toContain("hello, world");
    expect(spec.promptMarkdown.toLowerCase()).toContain("println");
    expect(spec.promptMarkdown).toContain("## Meet `println!`");
    expect(spec.promptMarkdown).toContain("## Task");
    expect(spec.promptMarkdown).toContain("## Expected output");
    expect(spec.solutionCode).toContain('println!("Hello, world!");');
    expect(spec.expectedOutput).toBe("Hello, world!\n");
    expect(spec.solutionCode).toMatch(/^fn main\(\)/);
    expect(spec.starterCode).toMatch(/^fn main\(\)/);
  });

  it("keeps all learner-facing challenge prose in English", () => {
    for (const spec of ALL_CHALLENGE_SPECS) {
      const prose = `${spec.promptMarkdown}\n${spec.hintsJson.join("\n")}`;
      expect(prose, spec.slug).not.toMatch(
        /\b(Tugas|Petunjuk|Kode Awal|Hasil yang diharapkan|Kenali|Saya belajar|Halo dari|Tampilkan|Gunakan|Ubah|Buat|Tulis|nilai|variabel|fungsi|baris)\b/i,
      );
    }
  });

  it("keeps only the first 12 lessons in the beginner program-output track", () => {
    const beginnerSpecs = ALL_CHALLENGE_SPECS.filter(
      (spec) => spec.expectedOutput !== null,
    );
    expect(beginnerSpecs.map((spec) => spec.number)).toEqual(
      Array.from({ length: 12 }, (_, index) => index + 1),
    );
    expect(beginnerSpecs.every((spec) => spec.solutionCode.includes("fn main()"))).toBe(true);
  });

  it("matches difficulty metadata with the XP and time budgets", () => {
    for (const spec of ALL_CHALLENGE_SPECS) {
      expect(["BEGINNER", "INTERMEDIATE", "ADVANCED"]).toContain(spec.difficulty);
      expect(spec.xpReward).toBeGreaterThanOrEqual(10);
      expect(spec.estimatedMinutes).toBeGreaterThanOrEqual(6);
    }
  });
});

describe("student-facing queries never expose hidden code", () => {
  for (const file of STUDENT_QUERY_FILES) {
    it(`${file} does not select solution, harness, or answer fields`, () => {
      const source = sourceOf(file);
      for (const field of FORBIDDEN_FIELDS) {
        expect(source).not.toContain(field);
      }
    });
  }
});
