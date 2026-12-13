export type PracticeExerciseSpec = {
  slug: string;
  title: string;
  promptMarkdown: string;
  starterCode: string;
  solutionCode: string;
  expectedOutput: string;
  hintsJson: string[];
  estimatedMinutes: number;
};
