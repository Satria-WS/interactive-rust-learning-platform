import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import { DifficultyBadge, difficultyLabel } from "./difficulty-badge";

describe("DifficultyBadge", () => {
  it("maps enum values to readable labels", () => {
    expect(difficultyLabel("BEGINNER")).toBe("Beginner");
    expect(difficultyLabel("INTERMEDIATE")).toBe("Intermediate");
    expect(difficultyLabel("ADVANCED")).toBe("Advanced");
  });

  it("renders the readable label instead of the raw enum", () => {
    const html = renderToStaticMarkup(<DifficultyBadge difficulty="BEGINNER" />);
    expect(html).toContain("Beginner");
    expect(html).not.toContain("BEGINNER");
  });
});
