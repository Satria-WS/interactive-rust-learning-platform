import { describe, expect, it } from "vitest";

import {
  isActiveRoute,
  isPublicSiteRoute,
  PRIMARY_NAV_ITEMS,
} from "./primary-nav-items";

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

  describe("isActiveRoute", () => {
    it("marks the exact route active", () => {
      expect(isActiveRoute("/paths", "/paths")).toBe(true);
    });

    it("marks a parent route active on its subpages", () => {
      expect(isActiveRoute("/courses/rust-fundamentals", "/courses")).toBe(true);
    });

    it("does not activate on lookalike prefixes", () => {
      expect(isActiveRoute("/learning", "/learn")).toBe(false);
      expect(isActiveRoute("/", "/learn")).toBe(false);
    });

    describe("isPublicSiteRoute", () => {
      it("recognizes the landing page and public reference pages", () => {
        expect(isPublicSiteRoute("/")).toBe(true);
        expect(isPublicSiteRoute("/cheatsheet")).toBe(true);
        expect(isPublicSiteRoute("/syllabus")).toBe(true);
        expect(isPublicSiteRoute("/glossary")).toBe(true);
      });

      it("does not classify learner routes as public", () => {
        expect(isPublicSiteRoute("/paths")).toBe(false);
        expect(isPublicSiteRoute("/courses/rust-fundamentals")).toBe(false);
      });
    });
  });
});
