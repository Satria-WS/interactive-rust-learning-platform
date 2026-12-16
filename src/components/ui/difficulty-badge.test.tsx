import { describe, expect, it } from "vitest";

import { renderWithThemeProvider } from "@/lib/test-utils";

import { DifficultyBadge, difficultyLabel } from "./difficulty-badge";

describe("DifficultyBadge", () => {
  it("maps enum values to readable labels", () => {
    expect(difficultyLabel("BEGINNER")).toBe("Beginner");
    expect(difficultyLabel("INTERMEDIATE")).toBe("Intermediate");
    expect(difficultyLabel("ADVANCED")).toBe("Advanced");
  });

  it("renders the readable label instead of the raw enum", () => {
    const html = renderWithThemeProvider(
      <DifficultyBadge difficulty="BEGINNER" />,
    );
    expect(html).toContain("Beginner");
    expect(html).not.toContain("BEGINNER");
  });

  it("falls back to the raw value for unknown difficulties", () => {
    const html = renderWithThemeProvider(
      <DifficultyBadge difficulty="EXPERT" />,
    );
    expect(html).toContain("EXPERT");
  });
});