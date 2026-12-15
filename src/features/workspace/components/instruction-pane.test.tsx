import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import InstructionPane from "./instruction-pane";

const practiceExercise = [
  "[Exercise 6] Immutable Variable Binding",
  "",
  'Task: Store `"Rust"` in `language` and print it.',
  "",
  'Hint: Use `let language = "Rust";`.',
  "",
  "Starter Code:",
  "",
  "```rust",
  "fn main() {",
  "    // Write your code here",
  "}",
  "```",
].join("\n");

const legacyArticle = [
  "# Printing Hello World",
  "",
  "## Kenali `println!`",
  "",
  "## Tugas",
  "",
  "Tampilkan tulisan menggunakan `println!`.",
].join("\n");

describe("InstructionPane", () => {
  it("shows the prominent Your task section for a recognized lesson", () => {
    const html = renderToStaticMarkup(
      <InstructionPane
        contentMarkdown={practiceExercise}
        hints={[]}
        lessonSlug="rust-ex-06"
      />,
    );

    expect(html).toContain("Immutable Variable Binding");
    expect(html).toContain("Your task");
    expect(html).toContain("bg-brand-soft");
    expect(html).toContain("Store");
    expect(html).toContain("print it");
  });

  it("labels the starter code and points to the workspace editor", () => {
    const html = renderToStaticMarkup(
      <InstructionPane
        contentMarkdown={practiceExercise}
        hints={[]}
        lessonSlug="rust-ex-06"
      />,
    );

    expect(html).toContain("Starter code");
    expect(html).toContain("Write or edit your solution in the workspace editor.");
    expect(html).toContain("hljs language-rust");
    expect(html).toContain("Write your code here");
  });

  it("keeps the authored hint out of the guide body", () => {
    const html = renderToStaticMarkup(
      <InstructionPane
        contentMarkdown={practiceExercise}
        hints={[]}
        lessonSlug="rust-ex-06"
      />,
    );

    expect(html).not.toContain("Use `let language");
  });

  it("preserves the Show hints action when hints exist", () => {
    const html = renderToStaticMarkup(
      <InstructionPane
        contentMarkdown={practiceExercise}
        hints={["Remember that bindings are immutable by default."]}
        lessonSlug="rust-ex-06"
      />,
    );

    expect(html).toContain("Show hints");
  });

  it("renders the complete Markdown fallback for unrecognized lessons", () => {
    const html = renderToStaticMarkup(
      <InstructionPane
        contentMarkdown={legacyArticle}
        hints={[]}
        lessonSlug="legacy-lesson"
      />,
    );

    expect(html).toContain("Read and complete");
    expect(html).not.toContain("Your task");
    expect(html).toContain("Printing Hello World");
    expect(html).toContain("Kenali");
    expect(html).toContain("Tampilkan tulisan menggunakan");
  });

  it("shows a neutral Understand → Code → Check sequence by default", () => {
    const html = renderToStaticMarkup(
      <InstructionPane
        contentMarkdown={practiceExercise}
        hints={[]}
        lessonSlug="rust-ex-06"
      />,
    );

    expect(html).toContain("Understand");
    expect(html).toContain("Code");
    expect(html).toContain("Check");
    expect(html).not.toContain("completed");
  });

  it("marks the Check step complete only when a run result exists", () => {
    const html = renderToStaticMarkup(
      <InstructionPane
        contentMarkdown={practiceExercise}
        hints={[]}
        lessonSlug="rust-ex-06"
        hasRunResult={true}
      />,
    );

    expect(html).toContain("bg-success-soft");
    expect(html).toContain("completed");
    // Opening tabs is not a signal; only the wired run result marks progress.
    expect(html.match(/bg-success-soft/g)).toHaveLength(1);
  });

  it("keeps the Rust reference links", () => {
    const html = renderToStaticMarkup(
      <InstructionPane
        contentMarkdown={legacyArticle}
        hints={[]}
        lessonSlug="legacy-lesson"
      />,
    );

    expect(html).toContain("Rust reference");
    expect(html).toContain("/cheatsheet");
    expect(html).toContain("/glossary");
    expect(html).toContain("/cheatsheet/common-errors");
  });
});