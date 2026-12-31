import { describe, expect, it } from "vitest";

import { SEEDED_LEARNING_PATHS } from "./learning-paths";

describe("seeded learning paths", () => {
  it("publishes a Rust Developer path that does not reuse the legacy slug", () => {
    expect(SEEDED_LEARNING_PATHS).toHaveLength(1);
    const path = SEEDED_LEARNING_PATHS[0];
    expect(path.slug).toBe("rust-developer-core");
    expect(path.slug).not.toBe("rust-developer");
    expect(path.title).toBe("Rust Developer");
    expect(path.isPublished).toBe(true);
  });

  it("orders the core courses from fundamentals through advanced practice", () => {
    const path = SEEDED_LEARNING_PATHS[0];
    expect(path.courseSlugs).toEqual([
      "rust-fundamentals",
      "rust-concept-guides",
      "rust-beyond-basics",
    ]);
    expect(new Set(path.courseSlugs).size).toBe(path.courseSlugs.length);
  });
});
