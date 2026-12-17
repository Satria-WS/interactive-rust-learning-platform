import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import { NewCoursePanel } from "./new-course-panel";

describe("NewCoursePanel", () => {
  it("starts with a launcher and keeps the form unmounted", () => {
    const html = renderToStaticMarkup(<NewCoursePanel orderIndex={1} />);

    expect(html).toContain("New course");
    expect(html).not.toContain('name="slug"');
  });
});
