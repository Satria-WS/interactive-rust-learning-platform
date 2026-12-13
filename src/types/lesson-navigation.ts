export type LessonNavigationItem = {
  slug: string;
  title: string;
  lessonType: "CODING" | "ARTICLE" | "QUIZ";
};

export type LessonNavigation = {
  previous: LessonNavigationItem | null;
  next: LessonNavigationItem | null;
  position: number;
  total: number;
};
