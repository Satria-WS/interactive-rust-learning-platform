import { describe, expect, it } from "vitest";

import { renderWithThemeProvider } from "@/lib/test-utils";
import { RustCheatSheetErrors } from "./rust-cheatsheet-errors";

describe("RustCheatSheetErrors", () => {
  it("preserves error category anchors and rustc explanation links", () => {
    const html = renderWithThemeProvider(<RustCheatSheetErrors />);

    expect(html).toContain('id="common-errors"');
    expect(html).toContain('id="ownership"');
    expect(html).toContain('id="borrow-checker"');
    expect(html).toContain('id="lifetime"');
    expect(html).toContain('id="type-errors"');
    expect(html).toContain('id="crates"');
    expect(html).toContain("E0502");
    expect(html).toContain(
      'href="https://doc.rust-lang.org/error_codes/E0502.html"',
    );
    expect(html).toContain('href="/glossary#borrow-checker"');
  });
});