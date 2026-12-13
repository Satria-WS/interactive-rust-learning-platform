export type QuizQuestionView = {
  id: string;
  prompt: string;
  type: "SINGLE" | "MULTIPLE";
  options: string[];
  explanation: string | null;
};
