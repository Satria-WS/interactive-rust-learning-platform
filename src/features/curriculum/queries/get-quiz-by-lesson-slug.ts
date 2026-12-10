import { db } from "@/lib/db";
import type { QuizQuestionView } from "@/features/workspace/types/workspace.types";

export async function getQuizByLessonSlug(userId: string, slug: string) {
  const lesson = await db.lesson.findFirst({
    where: {
      slug,
      lessonType: "QUIZ",
      module: { course: { isPublished: true } },
    },
    select: {
      id: true,
      slug: true,
      title: true,
      contentMarkdown: true,
      hintsJson: true,
      xpReward: true,
      estimatedMinutes: true,
      quizPassingScore: true,
      module: {
        select: {
          course: { select: { title: true } },
        },
      },
      lessonProgress: {
        where: { userId },
        select: { status: true, attemptsCount: true },
      },
      quizQuestions: {
        orderBy: { orderIndex: "asc" },
        select: {
          id: true,
          prompt: true,
          type: true,
          optionsJson: true,
          explanation: true,
        },
      },
    },
  });

  if (!lesson) return null;

  const questions: QuizQuestionView[] = lesson.quizQuestions.map((question) => ({
    id: question.id,
    prompt: question.prompt,
    type: question.type,
    options: Array.isArray(question.optionsJson)
      ? question.optionsJson.filter(
          (option): option is string => typeof option === "string",
        )
      : [],
    explanation: question.explanation,
  }));

  return {
    id: lesson.id,
    slug: lesson.slug,
    title: lesson.title,
    courseTitle: lesson.module.course.title,
    contentMarkdown: lesson.contentMarkdown,
    hintsJson: lesson.hintsJson,
    xpReward: lesson.xpReward,
    estimatedMinutes: lesson.estimatedMinutes,
    quizPassingScore: lesson.quizPassingScore,
    status: lesson.lessonProgress[0]?.status ?? null,
    attemptsCount: lesson.lessonProgress[0]?.attemptsCount ?? 0,
    questions,
  };
}
