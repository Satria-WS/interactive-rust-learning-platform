import { describe, expect, it } from "vitest";

import { ensureMainFunction } from "./rust-runner";

describe("ensureMainFunction", () => {
  it("appends an empty main function for function-only submissions", () => {
    expect(
      ensureMainFunction(
        'pub fn greeting() -> &\'static str { "Hello, Rust!" }',
      ),
    ).toContain("fn main()");
  });

  it("does not duplicate an existing main function", () => {
    const code = 'fn main() { println!("Hello"); }';
    expect(ensureMainFunction(code)).toBe(code);
  });
});
