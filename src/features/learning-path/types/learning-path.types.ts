export type PathDifficulty = "BEGINNER" | "INTERMEDIATE" | "ADVANCED";

export type PathLessonStatus = "NOT_STARTED" | "IN_PROGRESS" | "COMPLETED";

export type PathLessonInput = {
  slug: string;
  title: string;
  estimatedMinutes: number;
  status: PathLessonStatus;
};

export type PathCourseInput = {
  id: string;
  slug: string;
  title: string;
  description: string;
  difficulty: PathDifficulty;
  lessons: PathLessonInput[];
};

export type PathNextLesson = {
  courseSlug: string;
  courseTitle: string;
  lessonSlug: string;
  lessonTitle: string;
};

export type PathCourseProgress = PathCourseInput & {
  /** 1-based position of the course inside the path. */
  position: number;
  lessonCount: number;
  completedLessons: number;
  totalMinutes: number;
  percentage: number;
  isComplete: boolean;
  nextLesson: { slug: string; title: string } | null;
};

export type LearningPathProgress = {
  id: string;
  slug: string;
  title: string;
  description: string;
  difficulty: PathDifficulty;
  courseCount: number;
  lessonCount: number;
  completedLessons: number;
  completedCourses: number;
  totalMinutes: number;
  percentage: number;
  isComplete: boolean;
  courses: PathCourseProgress[];
  nextLesson: PathNextLesson | null;
};
