import { describe, expect, it } from "vitest";

import { renderWithThemeProvider } from "@/lib/test-utils";
import { RustCheatSheetBrowser } from "./rust-cheatsheet-browser";
import {
  rustCheatSheetCategories,
  rustCheatSheetEntries,
} from "@/lib/rust-cheatsheet";

function decodeEntities(html: string): string {
  return html
    .replaceAll("&quot;", '"')
    .replaceAll("&#x27;", "'")
    .replaceAll("&lt;", "<")
    .replaceAll("&gt;", ">")
    .replaceAll("&amp;", "&");
}

const category = rustCheatSheetCategories[0];
const entries = rustCheatSheetEntries.filter(
  (entry) => entry.categoryId === category.id,
);

function renderBrowser() {
  return decodeEntities(
    renderWithThemeProvider(
      <RustCheatSheetBrowser category={category} entries={entries} />,
    ),
  );
}

describe("RustCheatSheetBrowser", () => {
  it("renders the selected category's entries and anchor", () => {
    const html = renderBrowser();

    expect(html).toContain(`id="reference-${category.id}"`);
    for (const entry of entries) {
      expect(html).toContain(entry.title);
    }
    expect(html).not.toContain("Function parameters");
  });

  it("shows a category-scoped search input", () => {
    const html = renderBrowser();

    expect(html).toContain('id="cheatsheet-search"');
    expect(html).toContain(`Search ${category.title.toLowerCase()}`);
    expect(html).toContain('type="search"');
  });

  it("shows a copy control for every code snippet", () => {
    const html = renderBrowser();

    expect(html).toContain("Copy");
    const copyButtons = html.match(/aria-label="Copy the /g) ?? [];
    expect(copyButtons.length).toBe(entries.length);
  });

  it("links related entries to their glossary anchors", () => {
    const html = renderBrowser();
    const withGlossary = entries.filter(
      (entry) => entry.relatedGlossarySlug !== undefined,
    );

    expect(withGlossary.length).toBeGreaterThan(0);
    for (const entry of withGlossary) {
      expect(html).toContain(`href="/glossary#${entry.relatedGlossarySlug}"`);
    }
  });
});