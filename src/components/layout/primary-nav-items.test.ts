import { describe, expect, it } from "vitest";

import { PRIMARY_NAV_ITEMS } from "./primary-nav-items";

describe("primary navigation", () => {
  it("uses the same requested order across public and learner headers", () => {
    expect(PRIMARY_NAV_ITEMS.map((item) => item.label)).toEqual([
      "Learn",
      "Courses",
      "Paths",
      "Cheatsheet",
      "Syllabus",
      "Glossary",
    ]);

    expect(PRIMARY_NAV_ITEMS.map((item) => item.href)).toEqual([
      "/learn",
      "/courses",
      "/paths",
      "/cheatsheet",
      "/syllabus",
      "/glossary",
    ]);
  });
});
