import { Badge } from "@/components/ui/badge";
import MarkdownContent from "@/components/markdown-content";
import HintDrawer from "@/features/workspace/components/hint-drawer";
import LessonPageHeader from "@/features/workspace/components/lesson-page-header";

export default function ArticleLesson({
  lesson,
}: {
  lesson: {
    title: string;
    courseTitle: string;
    contentMarkdown: string;
    hints: string[];
    xpReward: number;
    status: string | null;
  };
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
              {completed ? "Completed" : "Reading mode"}
            </span>
          </div>
          <MarkdownContent content={lesson.contentMarkdown} />
          {lesson.hints.length > 0 && (
            <div className="mt-8 border-t border-zinc-200 pt-5">
              <HintDrawer hints={lesson.hints} />
            </div>
          )}
        </article>
      </main>
    </div>
  );
}
