import { Badge } from "@/components/ui/badge";
import { Alert } from "@/components/ui/alert";
import { LessonTypeBadge } from "@/components/ui/lesson-type-badge";
import MarkdownContent from "@/components/markdown-content";
import CompleteArticleButton from "@/features/workspace/components/complete-article-button";
import HintDrawer from "@/features/workspace/components/hint-drawer";
import LessonNavigation from "@/features/workspace/components/lesson-navigation";
import LessonPageHeader from "@/features/workspace/components/lesson-page-header";
import type { LessonNavigation as LessonNavigationData } from "@/features/curriculum/queries/get-lesson-navigation";

export default function ArticleLesson({
  lesson,
  navigation,
  previewMode = false,
}: {
  lesson: {
    slug: string;
    title: string;
    courseTitle: string;
    moduleTitle: string;
    contentMarkdown: string;
    hints: string[];
    xpReward: number;
    estimatedMinutes: number;
    status: string | null;
  };
  navigation: LessonNavigationData;
  previewMode?: boolean;
}) {
  const completed = lesson.status === "COMPLETED";

  return (
    <div className="flex h-full min-h-0 flex-col">
      <LessonPageHeader
        courseTitle={lesson.courseTitle}
        moduleTitle={lesson.moduleTitle}
        title={lesson.title}
        navigation={navigation}
      />
      <div className="min-h-0 flex-1 overflow-y-auto">
        <div className="mx-auto w-full max-w-3xl px-4 py-8 sm:px-6">
          <article className="rounded-xl border border-border bg-surface p-6 shadow-sm sm:p-8">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
              <LessonTypeBadge type="ARTICLE" />
              <span className="text-sm text-muted-foreground">
                {completed
                  ? "Completed"
                  : `${lesson.estimatedMinutes} min read · ${lesson.xpReward} XP`}
              </span>
            </div>
            <MarkdownContent content={lesson.contentMarkdown} />
            {lesson.hints.length > 0 ? (
              <div className="mt-8 border-t border-border pt-5">
                <HintDrawer hints={lesson.hints} lessonSlug={lesson.slug} />
              </div>
            ) : null}
            <div className="mt-8 border-t border-border pt-5">
              {previewMode ? (
                <Alert variant="warning" title="Admin preview">
                  This article is read-only until its course is published.
                </Alert>
              ) : (
                <CompleteArticleButton
                  lessonSlug={lesson.slug}
                  completed={completed}
                />
              )}
            </div>
            <div className="mt-8 flex flex-wrap items-center justify-between gap-3">
              <Badge variant="outline">
                {completed ? "Lesson complete" : "Read at your own pace"}
              </Badge>
              <LessonNavigation navigation={navigation} />
            </div>
          </article>
        </div>
      </div>
    </div>
  );
}
