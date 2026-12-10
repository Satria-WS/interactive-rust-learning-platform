import { describe, expect, it } from "vitest";

import { getSafeReturnPath } from "./safe-return-path";

describe("getSafeReturnPath", () => {
  it("keeps same-origin absolute paths", () => {
    expect(getSafeReturnPath("/learn")).toBe("/learn");
    expect(getSafeReturnPath("/workspace/hello-rust")).toBe(
      "/workspace/hello-rust",
    );
    expect(getSafeReturnPath("/courses?q=rust#top")).toBe("/courses?q=rust#top");
  });

  it("falls back for protocol-relative and foreign URLs", () => {
    expect(getSafeReturnPath("//evil.example")).toBe("/learn");
    expect(getSafeReturnPath("https://evil.example/learn")).toBe("/learn");
    expect(getSafeReturnPath("javascript:alert(1)")).toBe("/learn");
  });

  it("rejects backslashes and non-string values", () => {
    expect(getSafeReturnPath("\\\\evil.example")).toBe("/learn");
    expect(getSafeReturnPath(undefined)).toBe("/learn");
    expect(getSafeReturnPath(null)).toBe("/learn");
    expect(getSafeReturnPath(42)).toBe("/learn");
  });

  it("supports a custom fallback", () => {
    expect(getSafeReturnPath("https://evil.example", "/settings")).toBe(
      "/settings",
    );
  });
});
