"use client";

import { useActionState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { CheckCircle2, Loader2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { completeArticleLesson } from "@/features/workspace/actions/complete-article-lesson";

export default function CompleteArticleButton({
  lessonSlug,
  completed,
}: {
  lessonSlug: string;
  completed: boolean;
}) {
  const router = useRouter();
  const [state, action, pending] = useActionState(
    completeArticleLesson,
    null,
  );

  useEffect(() => {
    if (state?.success) router.refresh();
  }, [state, router]);

  return (
    <form action={action} className="flex flex-wrap items-center gap-3">
      <input type="hidden" name="lessonSlug" value={lessonSlug} />
      <Button type="submit" disabled={completed || pending}>
        {pending ? (
          <Loader2 className="animate-spin" aria-hidden="true" />
        ) : (
          <CheckCircle2 aria-hidden="true" />
        )}
        {completed ? "Completed" : "Mark as complete"}
      </Button>
      {state?.message && (
        <p
          role="status"
          aria-live="polite"
          className={
            state.success ? "text-sm text-green-700" : "text-sm text-red-600"
          }
        >
          {state.message}
        </p>
      )}
    </form>
  );
}
