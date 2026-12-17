import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import { ButtonLink } from "./button";

describe("ButtonLink", () => {
  it("renders a link element on the server", () => {
    const html = renderToStaticMarkup(
      <ButtonLink href="/workspace/lesson">Start lesson</ButtonLink>,
    );

    expect(html).toContain('href="/workspace/lesson"');
    expect(html).toContain(">Start lesson</a>");
    expect(html).not.toContain("<button");
    expect(html).not.toContain('type="button"');
  });

  it("maps variant and size to MUI button classes", () => {
    const html = renderToStaticMarkup(
      <ButtonLink href="/courses" variant="outline" size="sm">
        Browse
      </ButtonLink>,
    );

    expect(html).toContain("MuiButton-outlined");
    expect(html).toContain("MuiButton-sizeSmall");
  });

  it("forwards standard anchor attributes", () => {
    const html = renderToStaticMarkup(
      <ButtonLink
        href="/workspace/lesson"
        title="Lesson"
        aria-label="Open lesson"
        className="custom"
      >
        Open
      </ButtonLink>,
    );

    expect(html).toContain('title="Lesson"');
    expect(html).toContain('aria-label="Open lesson"');
    expect(html).toContain("custom");
  });
});
