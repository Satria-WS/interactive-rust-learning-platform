import { describe, expect, it } from "vitest";

import { getCodingBackHref } from "./workspace-navigation";

describe("getCodingBackHref", () => {
  it("points to the course detail page for a learner workspace", () => {
    expect(getCodingBackHref("rust-fundamentals", false)).toBe(
      "/courses/rust-fundamentals",
    );
  });

  it("omits the link in admin preview", () => {
    expect(getCodingBackHref("rust-fundamentals", true)).toBeUndefined();
  });

  it("omits the link when no course slug is available", () => {
    expect(getCodingBackHref(undefined, false)).toBeUndefined();
    expect(getCodingBackHref("", false)).toBeUndefined();
  });
});