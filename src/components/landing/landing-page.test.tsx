import { renderToStaticMarkup } from "react-dom/server";
import { ThemeProvider } from "@mui/material/styles";
import { describe, expect, it } from "vitest";

import theme from "@/lib/mui-theme";

import { LandingPage } from "./landing-page";

function renderLanding(): string {
  return renderToStaticMarkup(
    <ThemeProvider theme={theme}>
      <LandingPage fontClassName="font-fredoka-variable" />
    </ThemeProvider>,
  );
}

describe("LandingPage", () => {
  it("renders the hero headline and primary calls to action", () => {
    const html = renderLanding();

    expect(html).toContain("<h1");
    expect(html).toContain("Learn Rust by writing and testing");
    expect(html).toContain("real code.");
    expect(html).toContain('href="/register"');
    expect(html).toContain('href="#how-it-works"');
    expect(html).toContain('href="/login"');
    expect(html).toContain("font-fredoka-variable");
  });

  it("renders the three clay step cards as labelled articles", () => {
    const html = renderLanding();

    expect(html.match(/role="article"/g)).toHaveLength(3);
    expect(html).toContain('id="how-it-works"');
    expect(html).toContain('id="landing-step-01"');
    expect(html).toContain('id="landing-step-02"');
    expect(html).toContain('id="landing-step-03"');
    expect(html).toContain("Write real Rust");
    expect(html).toContain("Prove it with tests");
    expect(html).toContain("Keep the streak");
  });

  it("keeps the curriculum call to action and sign-in link", () => {
    const html = renderLanding();

    expect(html).toContain('id="start-learning-title"');
    expect(html).toContain("Start with Rust fundamentals.");
    expect(html).toContain('href="/syllabus"');
  });

  it("starts the lesson preview in its idle, clearly simulated state", () => {
    const html = renderLanding();

    expect(html).toContain("Lesson preview");
    expect(html).toContain("simulated run");
    expect(html).toContain('role="status"');
    expect(html).toContain("Ready when you are");
    expect(html).toContain(">Run tests<");
    expect(html).not.toContain("2 / 2 tests passed");
    expect(html).not.toContain("Run again");
  });
});
