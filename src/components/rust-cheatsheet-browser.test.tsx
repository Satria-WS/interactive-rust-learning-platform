import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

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

function renderBrowser() {
  return decodeEntities(renderToStaticMarkup(
    <RustCheatSheetBrowser
      categories={rustCheatSheetCategories}
      entries={rustCheatSheetEntries}
    />,
  ))
}

describe("RustCheatSheetBrowser", () => {
  it("renders every category heading", () => {
    const html = renderBrowser();
    for (const category of rustCheatSheetCategories) {
      expect(html).toContain(category.title);
      expect(html).toContain(`id="reference-${category.id}"`);
    }
  });

  it("renders entry titles", () => {
    const html = renderBrowser();
    for (const entry of rustCheatSheetEntries) {
      expect(html).toContain(entry.title);
    }
  });

  it("shows the search input", () => {
    const html = renderBrowser();
    expect(html).toContain('id="cheatsheet-search"');
    expect(html).toContain('type="search"');
  });

  it("shows the All filter button and every category filter", () => {
    const html = renderBrowser();
    expect(html).toContain("All</button>");
    for (const category of rustCheatSheetCategories) {
      expect(html).toContain(`${category.title}</button>`);
    }
    expect(html).toContain('aria-pressed="true"');
  });

  it("shows a copy control for every code snippet", () => {
    const html = renderBrowser();
    expect(html).toContain("Copy");
    const copyButtons = html.match(/aria-label="Copy the /g) ?? [];
    expect(copyButtons.length).toBe(rustCheatSheetEntries.length);
  });

  it("links related entries to their glossary anchors", () => {
    const html = renderBrowser();
    const withGlossary = rustCheatSheetEntries.filter(
      (entry) => entry.relatedGlossarySlug !== undefined,
    );
    expect(withGlossary.length).toBeGreaterThan(0);
    for (const entry of withGlossary) {
      expect(html).toContain(`href="/glossary#${entry.relatedGlossarySlug}"`);
    }
  });
});