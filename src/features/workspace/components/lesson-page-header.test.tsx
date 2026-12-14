import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import LessonPageHeader from "./lesson-page-header";
import type { LessonNavigation } from "@/types/lesson-navigation";

const navigation: LessonNavigation = {
  previous: { slug: "prev-lesson", title: "Previous lesson", lessonType: "CODING" },
  next: { slug: "next-lesson", title: "Next lesson", lessonType: "CODING" },
  position: 2,
  total: 5,
};

function renderHeader(backHref?: string) {
  return renderToStaticMarkup(
    <LessonPageHeader
      courseTitle="Rust Fundamentals"
      moduleTitle="Getting Started"
      title="Hello Rust"
      navigation={navigation}
      backHref={backHref}
    />,
  );
}

describe("LessonPageHeader", () => {
  it("renders a labeled Back-to-course link with the given destination", () => {
    const html = renderHeader("/courses/rust-fundamentals");

    expect(html).toContain("Back to course");
    expect(html).toContain('href="/courses/rust-fundamentals"');
    // The arrow icon stays decorative; the text label carries the name.
    expect(html).toContain("Back to course</a>");
    expect(html.match(/aria-hidden="true"/g)?.length ?? 0).toBeGreaterThan(0);
  });

  it("keeps Previous, Next, and Exit unchanged when Back is supplied", () => {
    const html = renderHeader("/courses/rust-fundamentals");

    expect(html).toContain('href="/workspace/prev-lesson"');
    expect(html).toContain("Previous");
    expect(html).toContain('href="/workspace/next-lesson"');
    expect(html).toContain("Next");
    expect(html).toContain('href="/learn"');
    expect(html).toContain("Exit");
  });

  it("places Back at the far left, before the lesson context, with actions on the right", () => {
    const html = renderHeader("/courses/rust-fundamentals");

    const backIndex = html.indexOf("Back to course");
    const contextIndex = html.indexOf("Lesson context");
    const navIndex = html.indexOf("Lesson navigation");
    const exitIndex = html.indexOf("Exit");

    expect(backIndex).toBeGreaterThan(-1);
    // Back sits immediately beside the course/module context, at the far left.
    expect(backIndex).toBeLessThan(contextIndex);
    // Lesson-level controls and Exit stay grouped on the right, after the context.
    expect(contextIndex).toBeLessThan(navIndex);
    expect(navIndex).toBeLessThan(exitIndex);
  });

  it("omits the Back link when no backHref is supplied (article/quiz headers)", () => {
    const html = renderHeader();

    expect(html).not.toContain("Back to course");
    expect(html).not.toContain("/courses/");
    // Existing navigation stays intact.
    expect(html).toContain('href="/workspace/prev-lesson"');
    expect(html).toContain('href="/workspace/next-lesson"');
    expect(html).toContain('href="/learn"');
    expect(html).toContain("Exit");
  });
});