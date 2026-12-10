"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useActionState } from "react";
import { CheckCircle2, Loader2 } from "lucide-react";
import { toast } from "sonner";

import { Alert } from "@/components/ui/alert";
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
    if (state?.success) {
      router.refresh();
      toast.success(state.message);
    } else if (state && !state.success) {
      toast.error(state.message);
    }
  }, [state, router]);

  if (completed) {
    return (
      <Alert variant="success" title="Article completed">
        This lesson is already complete. Use the navigation below to keep going.
      </Alert>
    );
  }

  return (
    <form action={action} className="space-y-3">
      <input type="hidden" name="lessonSlug" value={lessonSlug} />
      <Button type="submit" disabled={pending} aria-busy={pending}>
        {pending ? (
          <Loader2 className="animate-spin" aria-hidden="true" />
        ) : (
          <CheckCircle2 aria-hidden="true" />
        )}
        {pending ? "Marking complete…" : "Mark as complete"}
      </Button>
      {state?.message && !state.success ? (
        <p role="alert" className="text-sm text-danger">
          {state.message}
        </p>
      ) : null}
    </form>
  );
}
