export type ConceptQuizQuestion = {
  prompt: string;
  type: "SINGLE" | "MULTIPLE";
  options: string[];
  correct: number[];
  explanation: string;
};

export type ConceptArticle = {
  slug: string;
  title: string;
  contentMarkdown: string;
  hintsJson: string[];
  xpReward: number;
  estimatedMinutes: number;
};

export type ConceptQuiz = {
  slug: string;
  title: string;
  contentMarkdown: string;
  hintsJson: string[];
  xpReward: number;
  estimatedMinutes: number;
  quizPassingScore: number;
  questions: ConceptQuizQuestion[];
};

export type ConceptModule = {
  title: string;
  description: string;
  articles: ConceptArticle[];
  quiz: ConceptQuiz;
};
