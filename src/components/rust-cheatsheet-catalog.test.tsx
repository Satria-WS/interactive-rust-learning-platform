import { describe, expect, it } from "vitest";

import { renderWithThemeProvider } from "@/lib/test-utils";
import { RustCheatSheetCatalog } from "./rust-cheatsheet-catalog";
import { rustCheatSheetCategories } from "@/lib/rust-cheatsheet";
import { rustCheatSheetCatalogCards } from "@/lib/rust-cheatsheet-routes";

function decodeEntities(html: string): string {
  return html
    .replaceAll("&quot;", '"')
    .replaceAll("&#x27;", "'")
    .replaceAll("&lt;", "<")
    .replaceAll("&gt;", ">")
    .replaceAll("&amp;", "&");
}

function renderCatalog() {
  return decodeEntities(
    renderWithThemeProvider(
      <RustCheatSheetCatalog
        categories={rustCheatSheetCategories}
        cards={rustCheatSheetCatalogCards}
      />,
    ),
  );
}

describe("RustCheatSheetCatalog", () => {
  it("renders a detail card for every reference category", () => {
    const html = renderCatalog();

    for (const category of rustCheatSheetCategories) {
      expect(html).toContain(category.title);
      expect(html).toContain(`href="/cheatsheet/${category.id}"`);
      expect(html).toContain(`id="reference-${category.id}"`);
    }
  });

  it("renders the compiler error card and legacy category anchors", () => {
    const html = renderCatalog();

    expect(html).toContain("Common compiler errors");
    expect(html).toContain('href="/cheatsheet/common-errors"');
    for (const id of ["ownership", "borrow-checker", "lifetime", "type-errors", "crates"]) {
      expect(html).toContain(`id="${id}"`);
    }
  });

  it("provides search and category filters", () => {
    const html = renderCatalog();

    expect(html).toContain('id="cheatsheet-search"');
    expect(html).toContain('type="search"');
    expect(html).toContain('aria-label="Cheatsheet categories"');
    expect(html).toContain('aria-label="Filter by category"');
    expect(html).toContain("All topics</button>");
    for (const category of rustCheatSheetCategories) {
      expect(html).toContain(`${category.title}</button>`);
    }
  });
});