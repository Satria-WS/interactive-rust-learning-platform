import { Badge } from "@/components/ui/badge";
import MarkdownContent from "@/components/markdown-content";
import CompleteArticleButton from "@/features/workspace/components/complete-article-button";
import HintDrawer from "@/features/workspace/components/hint-drawer";
import LessonNavigation from "@/features/workspace/components/lesson-navigation";
import LessonPageHeader from "@/features/workspace/components/lesson-page-header";
import type { LessonNavigation as LessonNavigationData } from "@/features/curriculum/queries/get-lesson-navigation";

export default function ArticleLesson({
  lesson,
  navigation,
}: {
  lesson: {
    slug: string;
    title: string;
    courseTitle: string;
    contentMarkdown: string;
    hints: string[];
    xpReward: number;
    estimatedMinutes: number;
    status: string | null;
  };
  navigation: LessonNavigationData;
}) {
  const completed = lesson.status === "COMPLETED";

  return (
    <div className="flex min-h-screen flex-col bg-zinc-50">
      <LessonPageHeader
        courseTitle={lesson.courseTitle}
        title={lesson.title}
      />
      <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-8 sm:px-6">
        <article className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm sm:p-8">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <Badge variant="secondary">Article</Badge>
            <span className="text-sm text-zinc-600">
              {completed
                ? "Completed"
                : `${lesson.estimatedMinutes} min read · ${lesson.xpReward} XP`}
            </span>
          </div>
          <MarkdownContent content={lesson.contentMarkdown} />
          {lesson.hints.length > 0 && (
            <div className="mt-8 border-t border-zinc-200 pt-5">
              <HintDrawer hints={lesson.hints} />
            </div>
          )}
          <div className="mt-8 border-t border-zinc-200 pt-5">
            <CompleteArticleButton
              lessonSlug={lesson.slug}
              completed={completed}
            />
          </div>
          <LessonNavigation navigation={navigation} className="mt-6" />
        </article>
      </main>
    </div>
  );
}
