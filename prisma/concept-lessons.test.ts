import { describe, expect, it } from "vitest";

import { CONCEPT_MODULES } from "./concept-lessons";

const articles = CONCEPT_MODULES.flatMap(
  (conceptModule) => conceptModule.articles,
);
const quizzes = CONCEPT_MODULES.map((conceptModule) => conceptModule.quiz);
const allLessons = [...articles, ...quizzes];
const allQuestions = quizzes.flatMap((quiz) => quiz.questions);

describe("Rust Concept Guides content", () => {
  it("has five modules, each with two articles and one quiz", () => {
    expect(CONCEPT_MODULES).toHaveLength(5);
    for (const conceptModule of CONCEPT_MODULES) {
      expect(conceptModule.title.trim()).not.toBe("");
      expect(conceptModule.description.trim()).not.toBe("");
      expect(conceptModule.articles).toHaveLength(2);
      expect(conceptModule.quiz.questions).toHaveLength(5);
    }
  });

  it("contains ten articles and five quizzes with unique slugs", () => {
    expect(articles).toHaveLength(10);
    expect(quizzes).toHaveLength(5);
    expect(new Set(allLessons.map((lesson) => lesson.slug)).size).toBe(
      allLessons.length,
    );
    for (const lesson of allLessons) {
      expect(lesson.slug).toMatch(/^rust-concept-[a-z0-9-]+$/);
      expect(lesson.title.trim()).not.toBe("");
    }
  });

  it("gives every article substantial markdown and paired code fences", () => {
    for (const article of articles) {
      expect(article.contentMarkdown.length).toBeGreaterThan(800);
      expect(article.contentMarkdown.trim().startsWith("# ")).toBe(true);
      expect(article.contentMarkdown).toContain("## ");
      expect(
        (article.contentMarkdown.match(/```/g) ?? []).length % 2,
      ).toBe(0);
      expect(article.xpReward).toBeGreaterThan(0);
      expect(article.estimatedMinutes).toBeGreaterThan(0);
    }
  });

  it("gives every quiz five well-formed questions", () => {
    expect(allQuestions).toHaveLength(25);
    for (const quiz of quizzes) {
      expect(quiz.questions).toHaveLength(5);
      expect(quiz.quizPassingScore).toBeGreaterThanOrEqual(1);
      expect(quiz.quizPassingScore).toBeLessThanOrEqual(100);
      expect(quiz.xpReward).toBeGreaterThan(0);

      for (const question of quiz.questions) {
        expect(question.prompt.trim()).not.toBe("");
        expect(question.options.length).toBeGreaterThanOrEqual(2);
        expect(new Set(question.options).size).toBe(question.options.length);
        expect(question.correct.length).toBeGreaterThan(0);
        expect(new Set(question.correct).size).toBe(question.correct.length);
        expect(
          question.correct.every(
            (index) => index >= 0 && index < question.options.length,
          ),
        ).toBe(true);
        expect(question.explanation.trim()).not.toBe("");
        if (question.type === "SINGLE") {
          expect(question.correct).toHaveLength(1);
        } else {
          expect(question.correct.length).toBeGreaterThanOrEqual(2);
        }
      }
    }
  });

  it("does not reintroduce Indonesian lesson headings", () => {
    const learnerContent = allLessons
      .map((lesson) => lesson.contentMarkdown)
      .join("\n");

    expect(learnerContent).not.toMatch(
      /\b(Tugas|Petunjuk|Kode Awal|Hasil yang diharapkan|Saya belajar|Halo dari)\b/,
    );
  });
});
