import { describe, expect, it } from "vitest";

import { renderWithThemeProvider } from "@/lib/test-utils";
import { GlossaryBrowser } from "./glossary-browser";
import { rustGlossary } from "@/lib/rust-glossary";

describe("GlossaryBrowser", () => {
  it("renders foundational Rust terms with searchable anchors", () => {
    const html = renderWithThemeProvider(<GlossaryBrowser entries={rustGlossary} />);

    for (const term of [
      "Closure",
      "Generics",
      "HashMap",
      "Reference",
      "Slice",
      "String",
      "Vec",
    ]) {
      const entry = rustGlossary.find((item) => item.term === term);

      expect(entry).toBeDefined();
      expect(html).toContain(`>${term}</dt>`);
      expect(html).toContain(`id="${entry?.slug}"`);
    }
  });

  it("renders code examples inside definition lists with scrollable preformatted blocks", () => {
    const html = renderWithThemeProvider(<GlossaryBrowser entries={rustGlossary} />);

    expect(html).toContain("<dl");
    expect(html).toContain('id="result"');
    expect(html).toContain("<pre");
  });
});