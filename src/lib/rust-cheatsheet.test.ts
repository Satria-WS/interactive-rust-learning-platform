import { describe, expect, it } from "vitest";

import { rustGlossary } from "./rust-glossary";
import {
  rustCheatSheetCategories,
  rustCheatSheetEntries,
} from "./rust-cheatsheet";

describe("rust cheatsheet data", () => {
  it("gives every category at least one entry", () => {
    for (const category of rustCheatSheetCategories) {
      const entryCount = rustCheatSheetEntries.filter(
        (entry) => entry.categoryId === category.id,
      ).length;
      expect(entryCount, `category ${category.id} has no entries`).toBeGreaterThan(0);
    }
  });

  it("keeps category ids unique", () => {
    const ids = rustCheatSheetCategories.map((category) => category.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("keeps entry ids unique", () => {
    const ids = rustCheatSheetEntries.map((entry) => entry.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("resolves every entry category to a category", () => {
    const categoryIds = new Set(rustCheatSheetCategories.map((category) => category.id));
    for (const entry of rustCheatSheetEntries) {
      expect(
        categoryIds.has(entry.categoryId),
        `entry ${entry.id} references unknown category ${entry.categoryId}`,
      ).toBe(true);
    }
  });

  it("keeps every code snippet non-empty", () => {
    for (const entry of rustCheatSheetEntries) {
      expect(entry.code.trim(), `entry ${entry.id} has empty code`).not.toBe("");
    }
  });

  it("resolves every related glossary slug to a glossary entry", () => {
    const slugs = new Set(rustGlossary.map((entry) => entry.slug));
    for (const entry of rustCheatSheetEntries) {
      if (entry.relatedGlossarySlug) {
        expect(
          slugs.has(entry.relatedGlossarySlug),
          `entry ${entry.id} references unknown glossary slug ${entry.relatedGlossarySlug}`,
        ).toBe(true);
      }
    }
  });

  it("links every glossary term from a relevant cheatsheet entry", () => {
    const referencedSlugs = new Set(
      rustCheatSheetEntries.flatMap((entry) =>
        entry.relatedGlossarySlug ? [entry.relatedGlossarySlug] : [],
      ),
    );

    for (const entry of rustGlossary) {
      expect(
        referencedSlugs.has(entry.slug),
        `glossary term ${entry.term} has no cheatsheet link`,
      ).toBe(true);
    }
  });
});