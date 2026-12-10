import { describe, expect, it } from "vitest";

import {
  commonRustErrors,
  extractRustErrorCodes,
  getRustError,
  rustErrorCategories,
} from "./rust-errors";

describe("extractRustErrorCodes", () => {
  it("extracts unique error codes in order", () => {
    const stderr = [
      "error[E0502]: cannot borrow `values` as mutable",
      "error[E0597]: `value` does not live long enough",
      "error[E0502]: cannot borrow `values` as mutable",
    ].join("\n");

    expect(extractRustErrorCodes(stderr)).toEqual(["E0502", "E0597"]);
  });

  it("returns no codes for non-code compiler errors", () => {
    expect(
      extractRustErrorCodes(
        "error: could not compile `playground` due to 2 previous errors",
      ),
    ).toEqual([]);
  });

  it("limits the list to six codes", () => {
    const stderr = Array.from(
      { length: 8 },
      (_, index) => `error[E0${100 + index}]: example`,
    ).join("\n");

    expect(extractRustErrorCodes(stderr)).toHaveLength(6);
  });
});

describe("commonRustErrors", () => {
  it("exposes entries for every explained category", () => {
    const covered = new Set(commonRustErrors.map((error) => error.category));

    for (const category of rustErrorCategories) {
      expect(covered.has(category.id)).toBe(true);
    }
  });

  it("looks up a known code", () => {
    expect(getRustError("E0502")?.category).toBe("borrow-checker");
    expect(getRustError("E0106")?.category).toBe("lifetime");
    expect(getRustError("E9999")).toBeUndefined();
  });
});
