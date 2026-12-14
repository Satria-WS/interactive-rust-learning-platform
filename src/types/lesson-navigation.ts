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
  /**
   * Ordered lessons of the owning course, visible to the current viewer
   * (published-course rules for learners; full list in admin preview).
   * Optional so article/quiz consumers are unaffected.
   */
  lessons?: LessonNavigationItem[];
};
