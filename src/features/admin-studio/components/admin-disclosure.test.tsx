import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import { AdminDisclosure } from "./admin-disclosure";

describe("AdminDisclosure", () => {
  it("does not render a closed disclosure body", () => {
    const html = renderToStaticMarkup(
      <AdminDisclosure title="Lesson editor">
        <input name="lessonType" />
      </AdminDisclosure>,
    );

    expect(html).toContain("Lesson editor");
    expect(html).not.toContain('name="lessonType"');
  });

  it("renders the body when initially open", () => {
    const html = renderToStaticMarkup(
      <AdminDisclosure title="Lesson editor" defaultOpen>
        <input name="lessonType" />
      </AdminDisclosure>,
    );

    expect(html).toContain('name="lessonType"');
  });
});
