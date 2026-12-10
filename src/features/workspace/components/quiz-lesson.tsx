import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import MarkdownContent from "@/components/markdown-content";
import LessonPageHeader from "@/features/workspace/components/lesson-page-header";

export default function QuizLesson({
  lesson,
}: {
  lesson: {
    title: string;
    courseTitle: string;
    contentMarkdown: string;
  };
}) {
  return (
    <div className="flex min-h-screen flex-col bg-zinc-50">
      <LessonPageHeader
        courseTitle={lesson.courseTitle}
        title={lesson.title}
      />
      <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-8 sm:px-6">
        <section className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm sm:p-8">
          <Badge variant="secondary">Quiz</Badge>
          <h2 className="mt-4 text-xl font-bold">Quiz runner coming soon</h2>
          <p className="mt-2 text-sm text-zinc-600">
            This lesson is a quiz. The interactive quiz runner is not available
            yet, but you can read the lesson material below.
          </p>
          <div className="mt-6">
            <MarkdownContent content={lesson.contentMarkdown} />
          </div>
          <div className="mt-8 border-t border-zinc-200 pt-5">
            <Button asChild variant="outline" size="sm">
              <Link href="/learn">Back to roadmap</Link>
            </Button>
          </div>
        </section>
      </main>
    </div>
  );
}
