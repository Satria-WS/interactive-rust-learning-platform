export type ChallengeFilterStatus =
  | "NOT_STARTED"
  | "IN_PROGRESS"
  | "COMPLETED";

type ChallengeLike = {
  challengeDifficulty: "BEGINNER" | "INTERMEDIATE" | "ADVANCED";
  lessonProgress: Array<{ status: string }>;
};

export function filterChallenges<T extends ChallengeLike>(
  challenges: T[],
  difficultyFilter: string,
  statusFilter: string,
) {
  return challenges.filter((challenge) => {
    const matchesDifficulty =
      !difficultyFilter ||
      difficultyFilter === challenge.challengeDifficulty;
    const status =
      challenge.lessonProgress[0]?.status ?? "NOT_STARTED";
    const matchesStatus =
      !statusFilter ||
      (statusFilter === "NOT_STARTED" && status === "NOT_STARTED") ||
      (statusFilter === "IN_PROGRESS" && status === "IN_PROGRESS") ||
      (statusFilter === "COMPLETED" && status === "COMPLETED");

    return matchesDifficulty && matchesStatus;
  });
}
