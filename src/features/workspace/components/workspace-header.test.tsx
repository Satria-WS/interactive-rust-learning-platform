import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import WorkspaceHeader from "./workspace-header";
import type { LessonNavigationItem } from "@/types/lesson-navigation";

const lessons: LessonNavigationItem[] = [
  { slug: "ex-01", title: "Hello Rust", lessonType: "CODING" },
  { slug: "ex-02", title: "Print Two Lines", lessonType: "CODING" },
  { slug: "ex-03", title: "Formatting", lessonType: "CODING" },
];

function renderHeader(overrides: Partial<Parameters<typeof WorkspaceHeader>[0]> = {}) {
  return renderToStaticMarkup(
    <WorkspaceHeader
      learner={{ name: "Ada Lovelace", role: "STUDENT" }}
      stats={{ totalXp: 0, currentStreak: 2 }}
      courseTitle="Rust Practice Exercises"
      moduleTitle="Basics"
      lessonSlug="ex-02"
      lessonTitle="Print Two Lines"
      courseHref="/courses/rust-practice-exercises"
      lessons={lessons}
      onLessonSelect={() => {}}
      {...overrides}
    />,
  );
}

describe("WorkspaceHeader", () => {
  it("orders brand, lesson context, then learner utilities left to right", () => {
    const html = renderHeader();

    const brand = html.indexOf(">KR<");
    const context = html.indexOf('aria-label="Lesson context"');
    const utilities = html.indexOf("open profile");

    expect(brand).toBeGreaterThan(-1);
    expect(context).toBeGreaterThan(brand);
    expect(utilities).toBeGreaterThan(context);
  });

  it("links the course breadcrumb directly to the course detail page", () => {
    const html = renderHeader();

    expect(html).toContain('href="/courses/rust-practice-exercises"');
    expect(html).toContain("Back to Rust Practice Exercises course");
  });

  it("shows the course context without a public link during admin preview", () => {
    const html = renderHeader({ courseHref: undefined });

    expect(html).toContain("Rust Practice Exercises");
    expect(html).not.toContain("/courses/");
  });

  it("renders the lesson selector listing visible lessons and marking the current one", () => {
    const html = renderHeader();

    expect(html).toContain('aria-label="Jump to lesson"');
    expect(html).toContain('value="ex-01"');
    expect(html).toContain('value="ex-02"');
    expect(html).toContain('value="ex-03"');
    // Current lesson is identified in the selector.
    expect(html).toMatch(/<option value="ex-02"[^>]*selected/);
  });

  it("falls back to a plain lesson title when no lesson list is available", () => {
    const html = renderHeader({ lessons: undefined });

    expect(html).not.toContain("<select");
    expect(html).toContain("Print Two Lines");
  });

  it("derives the level label from existing XP without inventing progress", () => {
    const html = renderHeader({ stats: { totalXp: 0, currentStreak: 0 } });

    expect(html).toContain("Level 1");
    expect(html).toContain("Level 1, 0 XP, 0 day streak, open profile");

    const leveled = renderHeader({ stats: { totalXp: 150, currentStreak: 3 } });
    expect(leveled).toContain("Level 2");
  });

  it("keeps Exit reachable and exposes an accessible menu at narrow widths", () => {
    const html = renderHeader();

    expect(html).toContain('href="/learn"');
    expect(html).toContain("Exit");
    expect(html).toContain('aria-label="Open workspace menu"');
    // Icons stay decorative; labels carry the accessible names.
    expect(html).toContain('aria-label="KaratRust home"');
  });
});