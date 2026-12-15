import { describe, expect, it } from "vitest";

import {
  COMMON_ERRORS_CHEATSHEET_SLUG,
  getRustCheatSheetDetail,
  rustCheatSheetCatalogCards,
} from "./rust-cheatsheet-routes";
import { rustCheatSheetCategories } from "./rust-cheatsheet";

describe("Rust cheatsheet routes", () => {
  it("maps each category slug to its category entries", () => {
    for (const category of rustCheatSheetCategories) {
      const detail = getRustCheatSheetDetail(category.id);

      expect(detail?.kind).toBe("category");
      if (detail?.kind === "category") {
        expect(detail.category).toEqual(category);
        expect(detail.entries.length).toBeGreaterThan(0);
        expect(
          detail.entries.every((entry) => entry.categoryId === category.id),
        ).toBe(true);
      }
    }
  });

  it("resolves the dedicated compiler-errors slug", () => {
    expect(getRustCheatSheetDetail(COMMON_ERRORS_CHEATSHEET_SLUG)).toEqual({
      kind: "errors",
    });
  });

  it("rejects unknown route slugs", () => {
    expect(getRustCheatSheetDetail("not-a-rust-topic")).toBeUndefined();
  });

  it("provides unique card slugs for every category and compiler errors", () => {
    const slugs = rustCheatSheetCatalogCards.map((card) => card.slug);

    expect(slugs).toHaveLength(rustCheatSheetCategories.length + 1);
    expect(new Set(slugs).size).toBe(slugs.length);
    expect(slugs).toContain(COMMON_ERRORS_CHEATSHEET_SLUG);
  });
});
