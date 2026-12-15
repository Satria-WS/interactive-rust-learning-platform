import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import { GlossaryBrowser } from "./glossary-browser";
import { rustGlossary } from "@/lib/rust-glossary";

describe("GlossaryBrowser", () => {
  it("renders foundational Rust terms with searchable anchors", () => {
    const html = renderToStaticMarkup(<GlossaryBrowser entries={rustGlossary} />);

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
      expect(html).toContain(`<dt class="font-semibold text-foreground">${term}</dt>`);
      expect(html).toContain(`id="${entry?.slug}"`);
    }
  });

  it("allows long code examples to scroll inside a shrinkable glossary card", () => {
    const html = renderToStaticMarkup(<GlossaryBrowser entries={rustGlossary} />);

    expect(html).toMatch(/<dl class="[^"]*min-w-0/);
    expect(html).toMatch(/id="result" class="[^"]*min-w-0/);
    expect(html).toMatch(/<pre class="[^"]*overflow-x-auto/);
  });
});
