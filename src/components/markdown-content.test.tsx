import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import MarkdownContent from "./markdown-content";

describe("MarkdownContent", () => {
  it("renders headings, emphasis, links, lists, tables, and fenced code", () => {
    const html = renderToStaticMarkup(
      <MarkdownContent
        content={[
          "# Hello Rust",
          "",
          "A **bold** statement with a [link](https://www.rust-lang.org/).",
          "",
          "- first",
          "- second",
          "",
          "| Name | Value |",
          "| --- | --- |",
          "| edition | 2021 |",
          "",
          "```rust",
          'fn main() { println!("hi"); }',
          "```",
        ].join("\n")}
      />,
    );

    expect(html).toContain("<h1>Hello Rust</h1>");
    expect(html).toContain("<strong>bold</strong>");
    expect(html).toContain('href="https://www.rust-lang.org/"');
    expect(html).toContain("<ul>");
    expect(html).toContain("<table>");
    expect(html).toContain("hljs");
    expect(html).toContain("language-rust");
  });

  it("escapes raw HTML instead of rendering it", () => {
    const html = renderToStaticMarkup(
      <MarkdownContent content={'<script>alert("xss")</script>\n\nHello'} />,
    );

    expect(html).not.toContain("<script>");
    expect(html).toContain("&lt;script&gt;");
    expect(html).toContain("Hello");
  });
});
