import { describe, expect, it } from "vitest";

import { parseLessonGuide } from "./parse-lesson-guide";

describe("parseLessonGuide", () => {
  const markdown = [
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

  it("extracts a practice exercise and keeps its hint out of the guide content", () => {
    expect(parseLessonGuide(markdown)).toEqual({
      recognized: true,
      title: "Immutable Variable Binding",
      task: 'Store `"Rust"` in `language` and print it.',
      starterCode: "fn main() {\n    // Write your code here\n}",
      contentMarkdown: [
        "[Exercise 6] Immutable Variable Binding",
        "",
        'Task: Store `"Rust"` in `language` and print it.',
        "",
        "Starter Code:",
        "",
        "```rust",
        "fn main() {",
        "    // Write your code here",
        "}",
        "```",
      ].join("\n"),
    });
  });

  it.each([
    ["Task", markdown.replace('Task: Store `"Rust"` in `language` and print it.\n\n', "")],
    ["Hint", markdown.replace('Hint: Use `let language = "Rust";`.\n\n', "")],
    ["Starter Code", markdown.replace(/\n\nStarter Code:[\s\S]*$/, "")],
  ])("returns the original Markdown when the %s section is missing", (_, incomplete) => {
    expect(parseLessonGuide(incomplete)).toEqual({
      recognized: false,
      contentMarkdown: incomplete,
    });
  });

  it("returns the original Markdown for other lesson formats", () => {
    const markdown = [
      "# Printing Hello World",
      "",
      "## Kenali `println!`",
      "",
      "## Tugas",
      "",
      "Tampilkan tulisan menggunakan `println!`.",
    ].join("\n");

    expect(parseLessonGuide(markdown)).toEqual({
      recognized: false,
      contentMarkdown: markdown,
    });
  });
});
