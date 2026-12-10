import { notFound } from "next/navigation";
import { headers } from "next/headers";

import { auth } from "@/lib/auth";
import { getLessonBySlug } from "@/features/curriculum/queries/get-lesson-by-slug";
import { getLessonNavigation } from "@/features/curriculum/queries/get-lesson-navigation";
import { getQuizByLessonSlug } from "@/features/curriculum/queries/get-quiz-by-lesson-slug";
import ArticleLesson from "@/features/workspace/components/article-lesson";
import QuizLesson from "@/features/workspace/components/quiz-lesson";
import WorkspaceShell from "@/features/workspace/components/workspace-shell";
import { workspaceHintsSchema } from "@/features/workspace/schemas/workspace-schema";

export const instant = false;

export default async function WorkspacePage({
  params,
}: {
  params: Promise<{ lessonSlug: string }>;
}) {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) notFound();

  const { lessonSlug } = await params;
  const lesson = await getLessonBySlug(session.user.id, lessonSlug);
  if (!lesson) notFound();

  const hints = workspaceHintsSchema.parse(lesson.hintsJson);
  const progress = lesson.lessonProgress[0];
  const navigation = await getLessonNavigation(lessonSlug);
  const lessonView = {
    slug: lesson.slug,
    title: lesson.title,
    courseTitle: lesson.module.course.title,
    contentMarkdown: lesson.contentMarkdown,
    hints,
    xpReward: lesson.xpReward,
    estimatedMinutes: lesson.estimatedMinutes,
    status: progress?.status ?? null,
    attemptsCount: progress?.attemptsCount ?? 0,
  };

  if (lesson.lessonType === "ARTICLE") {
    return (
      <ArticleLesson
        key={lesson.slug}
        lesson={lessonView}
        navigation={navigation}
      />
    );
  }

  if (lesson.lessonType === "QUIZ") {
    const quiz = await getQuizByLessonSlug(session.user.id, lessonSlug);
    if (!quiz) notFound();

    return (
      <QuizLesson
        key={lesson.slug}
        lesson={{
          ...lessonView,
          quizPassingScore: quiz.quizPassingScore,
          attemptsCount: quiz.attemptsCount,
        }}
        questions={quiz.questions}
        navigation={navigation}
      />
    );
  }

  return (
    <WorkspaceShell
      key={lesson.slug}
      lesson={{
        ...lessonView,
        starterCode: lesson.starterCode,
        initialCode: progress?.savedCode ?? lesson.starterCode,
      }}
      navigation={navigation}
    />
  );
}
