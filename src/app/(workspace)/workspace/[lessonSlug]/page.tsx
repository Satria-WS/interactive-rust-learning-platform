import { notFound } from "next/navigation";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { Eye } from "lucide-react";

import { learnMix, learnToken } from "@/components/learn/learn-styles";
import { requireCurrentSession } from "@/lib/get-current-session";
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
  const session = await requireCurrentSession();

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
    courseId: lesson.module.course.id,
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
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        gap: 1,
        borderBottom: `2px solid ${learnMix("outline", 75)}`,
        bgcolor: learnMix("butter", 32),
        px: { xs: 2, sm: 3 },
        py: 1,
        fontSize: "0.875rem",
        lineHeight: "1.25rem",
        color: learnToken("ink"),
        boxShadow: `inset 0 -3px 0 ${learnMix("surface", 55)}`,
      }}
    >
      <Eye size={16} aria-hidden="true" />
      <Typography component="span" sx={{ fontSize: "inherit", lineHeight: "inherit" }}>
        Admin preview: this lesson is read-only until its course is published.
      </Typography>
    </Box>
  ) : null;

  if (lesson.lessonType === "ARTICLE") {
    return (
      <Box sx={{ display: "flex", height: "100%", minHeight: 0, flexDirection: "column" }}>
        {previewBanner}
        <Box sx={{ minHeight: 0, flex: 1 }}>
          <ArticleLesson
            key={lesson.slug}
            lesson={lessonView}
            navigation={navigation}
            previewMode={previewMode}
          />
        </Box>
      </Box>
    );
  }

  if (lesson.lessonType === "QUIZ") {
    const quiz = await getQuizByLessonSlug(session.user.id, lessonSlug, {
      includeUnpublished: previewMode,
    });
    if (!quiz) notFound();

    return (
      <Box sx={{ display: "flex", height: "100%", minHeight: 0, flexDirection: "column" }}>
        {previewBanner}
        <Box sx={{ minHeight: 0, flex: 1 }}>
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
        </Box>
      </Box>
    );
  }

  const headerStats = await getUserHeaderStats(session.user.id);

  return (
    <Box sx={{ display: "flex", height: "100%", minHeight: 0, flexDirection: "column" }}>
      {previewBanner}
      <Box sx={{ minHeight: 0, flex: 1 }}>
        <WorkspaceShell
          key={lesson.slug}
          lesson={{
            ...lessonView,
            starterCode: lesson.starterCode,
            initialCode: progress?.savedCode ?? lesson.starterCode,
            courseSlug: lesson.module.course.slug,
          }}
          navigation={navigation}
          learner={{
            name: session.user.name ?? session.user.email,
            role: session.user.role ?? "STUDENT",
          }}
          stats={headerStats}
          previewMode={previewMode}
        />
      </Box>
    </Box>
  );
}
