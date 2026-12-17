import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import { CourseAccordion } from "./course-accordion";

describe("CourseAccordion", () => {
  it("starts collapsed and does not render the editor body", () => {
    const html = renderToStaticMarkup(
      <CourseAccordion
        id="course-rust"
        title="Rust fundamentals"
        description="Build a foundation in Rust."
        slug="rust-fundamentals"
        difficulty="BEGINNER"
        isPublished
        moduleCount={2}
        lessonCount={8}
      >
        <input name="lessonType" />
      </CourseAccordion>,
    );

    expect(html).toContain("Rust fundamentals");
    expect(html).toContain("8 lessons");
    expect(html).not.toContain("open=");
    expect(html).not.toContain('name="lessonType"');
  });
});
