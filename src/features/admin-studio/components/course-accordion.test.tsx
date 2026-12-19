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
        actions={<button type="button">Delete course</button>}
      >
        <input name="lessonType" />
      </CourseAccordion>,
    );
    const triggerEnd = html.indexOf("</summary>");

    expect(html).toContain("Rust fundamentals");
    expect(html).toContain("8 lessons");
    expect(html).not.toContain('name="lessonType"');
    expect(html).toContain("<details");
    expect(html).not.toMatch(/<details[^>]*\bopen\b/);
    expect(html.indexOf("Beginner")).toBeGreaterThan(triggerEnd);
    expect(html.indexOf("Published")).toBeGreaterThan(triggerEnd);
    expect(html.indexOf("Delete course")).toBeGreaterThan(triggerEnd);
  });
});
