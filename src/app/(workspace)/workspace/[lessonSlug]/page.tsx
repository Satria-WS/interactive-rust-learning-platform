import { notFound } from "next/navigation";
import { headers } from "next/headers";
import { Eye } from "lucide-react";

import { auth } from "@/lib/auth";
import { getLessonBySlug } from "@/features/curriculum/queries/get-lesson-by-slug";
import { getLessonNavigation } from "@/features/curriculum/queries/get-lesson-navigation";
import { getQuizByLessonSlug } from "@/features/curriculum/queries/get-quiz-by-lesson-slug";
import { getUserHeaderStats } from "@/features/progress/queries/get-user-header-stats";
import ArticleLesson from "@/features/workspace/components/article-lesson";
import QuizLesson from "@/features/workspace/components/quiz-lesson";
import WorkspaceShell from "@/features/workspace/components/workspace-shell";
import { workspaceHintsSchema } from "@/features/workspace/schemas/workspace-schema";

export const instant = false;

export const metadata = {
  title: "Lesson workspace",
};

export default async function WorkspacePage({
  params,
  searchParams,
}: {
  params: Promise<{ lessonSlug: string }>;
  searchParams: Promise<{ preview?: string | string[] }>;
}) {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) notFound();

  const { lessonSlug } = await params;
  const query = await searchParams;
  const previewMode =
    query.preview === "1" && session.user.role === "ADMIN";

  const lesson = await getLessonBySlug(session.user.id, lessonSlug, {
    includeUnpublished: previewMode,
  });
  if (!lesson) notFound();

  const parsedHints = workspaceHintsSchema.safeParse(lesson.hintsJson);
  const hints = parsedHints.success ? parsedHints.data : [];
  const progress = lesson.lessonProgress[0];
  const navigation = await getLessonNavigation(lessonSlug, {
    includeUnpublished: previewMode,
  });
  const lessonView = {
    slug: lesson.slug,
    title: lesson.title,
    courseTitle: lesson.module.course.title,
    moduleTitle: lesson.module.title,
    contentMarkdown: lesson.contentMarkdown,
    hints,
    xpReward: lesson.xpReward,
    estimatedMinutes: lesson.estimatedMinutes,
    status: progress?.status ?? null,
    attemptsCount: progress?.attemptsCount ?? 0,
  };
  const previewBanner = previewMode ? (
    <div className="flex items-center gap-2 border-b border-warning/20 bg-warning-soft px-4 py-2 text-sm text-warning sm:px-6">
      <Eye className="size-4" aria-hidden="true" />
      Admin preview: this lesson is read-only until its course is published.
    </div>
  ) : null;

  if (lesson.lessonType === "ARTICLE") {
    return (
      <div className="flex h-full min-h-0 flex-col">
        {previewBanner}
        <div className="min-h-0 flex-1">
          <ArticleLesson
            key={lesson.slug}
            lesson={lessonView}
            navigation={navigation}
            previewMode={previewMode}
          />
        </div>
      </div>
    );
  }

  if (lesson.lessonType === "QUIZ") {
    const quiz = await getQuizByLessonSlug(session.user.id, lessonSlug, {
      includeUnpublished: previewMode,
    });
    if (!quiz) notFound();

    return (
      <div className="flex h-full min-h-0 flex-col">
        {previewBanner}
        <div className="min-h-0 flex-1">
          <QuizLesson
            key={lesson.slug}
            lesson={{
              ...lessonView,
              quizPassingScore: quiz.quizPassingScore,
              attemptsCount: quiz.attemptsCount,
              lastAttempt: quiz.lastAttempt,
            }}
            questions={quiz.questions}
            navigation={navigation}
            previewMode={previewMode}
          />
        </div>
      </div>
    );
  }

  const headerStats = await getUserHeaderStats(session.user.id);

  return (
    <div className="flex h-full min-h-0 flex-col">
      {previewBanner}
      <div className="min-h-0 flex-1">
        <WorkspaceShell
          key={lesson.slug}
          lesson={{
            ...lessonView,
            starterCode: lesson.starterCode,
            initialCode: progress?.savedCode ?? lesson.starterCode,
            courseSlug: lesson.module.course.slug,
          }}
          navigation={navigation}
          learner={{ name: session.user.name ?? session.user.email, role: session.user.role ?? "STUDENT" }}
          stats={headerStats}
          previewMode={previewMode}
        />
      </div>
    </div>
  );
}
