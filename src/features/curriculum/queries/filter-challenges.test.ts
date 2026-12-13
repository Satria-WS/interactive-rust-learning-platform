import { describe, expect, it } from "vitest";

import { filterChallenges } from "./filter-challenges";

const beginner = {
  slug: "hello-rust",
  challengeDifficulty: "BEGINNER" as const,
  lessonProgress: [{ status: "NOT_STARTED" }],
};

const completedMedium = {
  slug: "ownership-rules",
  challengeDifficulty: "INTERMEDIATE" as const,
  lessonProgress: [{ status: "COMPLETED" }],
};

describe("filterChallenges", () => {
  it("returns every challenge without filters", () => {
    expect(filterChallenges([beginner, completedMedium], "", "")).toHaveLength(2);
  });

  it("filters by challenge difficulty", () => {
    expect(
      filterChallenges([beginner, completedMedium], "BEGINNER", ""),
    ).toEqual([beginner]);
  });

  it("filters by learner status", () => {
    expect(
      filterChallenges([beginner, completedMedium], "", "COMPLETED"),
    ).toEqual([completedMedium]);
  });

  it("combines difficulty and status filters", () => {
    expect(
      filterChallenges(
        [beginner, completedMedium],
        "INTERMEDIATE",
        "COMPLETED",
      ),
    ).toEqual([completedMedium]);
  });
});
