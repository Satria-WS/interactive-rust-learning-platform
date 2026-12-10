import { notFound } from "next/navigation";
import { headers } from "next/headers";

import { auth } from "@/lib/auth";
import { getLessonBySlug } from "@/features/curriculum/queries/get-lesson-by-slug";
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
  const lessonView = {
    title: lesson.title,
    courseTitle: lesson.module.course.title,
    contentMarkdown: lesson.contentMarkdown,
    hints,
    xpReward: lesson.xpReward,
    status: progress?.status ?? null,
  };

  if (lesson.lessonType === "ARTICLE") {
    return <ArticleLesson lesson={lessonView} />;
  }

  if (lesson.lessonType === "QUIZ") {
    return <QuizLesson lesson={lessonView} />;
  }

  return (
    <WorkspaceShell
      lesson={{
        slug: lesson.slug,
        ...lessonView,
        starterCode: lesson.starterCode,
        initialCode: progress?.savedCode ?? lesson.starterCode,
        attemptsCount: progress?.attemptsCount ?? 0,
      }}
    />
  );
}
