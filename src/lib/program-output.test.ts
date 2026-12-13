import { describe, expect, it } from "vitest";

import { matchesExpectedOutput, normalizeProgramOutput } from "./program-output";

describe("program output validation", () => {
  it("normalizes Windows line endings without trimming meaningful output", () => {
    expect(normalizeProgramOutput("Hello!\r\n")).toBe("Hello!\n");
    expect(matchesExpectedOutput("Hello!\r\n", "Hello!\n")).toBe(true);
  });

  it("requires the exact expected text and line breaks", () => {
    expect(matchesExpectedOutput("Hello!\n", "Hello!\n")).toBe(true);
    expect(matchesExpectedOutput("Hello!\n", "Hello!\n\n")).toBe(false);
    expect(matchesExpectedOutput("Hello!\nExtra\n", "Hello!\n")).toBe(false);
  });
});
