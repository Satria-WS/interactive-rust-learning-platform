import { describe, expect, it } from "vitest";

import {
  createExpectedOutputTestResult,
  matchesExpectedOutput,
  normalizeProgramOutput,
} from "./program-output";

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

  it("reports expected-output checks as pass or fail checklist entries", () => {
    expect(
      createExpectedOutputTestResult("Hello!\r\n", "Hello!\n", true),
    ).toEqual({ name: "expected_output", status: "passed" });
    expect(
      createExpectedOutputTestResult("Hello!\nExtra\n", "Hello!\n", true),
    ).toEqual({ name: "expected_output", status: "failed" });
    expect(
      createExpectedOutputTestResult("Hello!\n", "Hello!\n", false),
    ).toEqual({ name: "expected_output", status: "failed" });
  });
});
