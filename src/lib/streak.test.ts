import { describe, expect, it } from "vitest";

import { getActiveStreak, getNextStreak } from "./streak";

function utc(year: number, month: number, day: number, hour = 12): Date {
  return new Date(Date.UTC(year, month - 1, day, hour));
}

describe("getActiveStreak", () => {
  it("returns 0 when there is no last activity", () => {
    expect(getActiveStreak(5, null, utc(2026, 1, 10))).toBe(0);
  });

  it("keeps the streak on the same UTC day", () => {
    expect(
      getActiveStreak(5, utc(2026, 1, 10, 1), utc(2026, 1, 10, 23)),
    ).toBe(5);
  });

  it("keeps the streak when the last activity was yesterday", () => {
    expect(getActiveStreak(5, utc(2026, 1, 9), utc(2026, 1, 10))).toBe(5);
  });

  it("resets the streak after a missed day", () => {
    expect(getActiveStreak(5, utc(2026, 1, 8), utc(2026, 1, 10))).toBe(0);
  });

  it("resets when the last activity is in the future", () => {
    expect(getActiveStreak(5, utc(2026, 1, 11), utc(2026, 1, 10))).toBe(0);
  });

  it("keeps the streak across a month boundary", () => {
    expect(getActiveStreak(3, utc(2026, 1, 31), utc(2026, 2, 1))).toBe(3);
  });
});

describe("getNextStreak", () => {
  it("starts at 1 when there is no last activity", () => {
    expect(getNextStreak(0, null, utc(2026, 1, 10))).toBe(1);
  });

  it("does not increase twice on the same UTC day", () => {
    expect(getNextStreak(5, utc(2026, 1, 10, 1), utc(2026, 1, 10, 23))).toBe(5);
  });

  it("increments when the last activity was yesterday", () => {
    expect(getNextStreak(5, utc(2026, 1, 9), utc(2026, 1, 10))).toBe(6);
  });

  it("increments across a month boundary", () => {
    expect(getNextStreak(3, utc(2026, 1, 31), utc(2026, 2, 1))).toBe(4);
  });

  it("restarts at 1 after a missed day", () => {
    expect(getNextStreak(5, utc(2026, 1, 8), utc(2026, 1, 10))).toBe(1);
  });

  it("restarts at 1 when the last activity is in the future", () => {
    expect(getNextStreak(5, utc(2026, 1, 11), utc(2026, 1, 10))).toBe(1);
  });
});
