"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useActionState } from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { CheckCircle2, Loader2 } from "lucide-react";

import { Alert } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/toast";
import { completeArticleLesson } from "@/features/workspace/actions/complete-article-lesson";
import { workspaceClayButton } from "@/features/workspace/components/workspace-styles";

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
    <Box
      component="form"
      action={action}
      sx={{ display: "flex", flexDirection: "column", gap: 1.5 }}
    >
      <input type="hidden" name="lessonSlug" value={lessonSlug} />
      <Box>
        <Button
          type="submit"
          disabled={pending}
          aria-busy={pending}
          sx={workspaceClayButton()}
        >
          {pending ? (
            <Box
              component="span"
              aria-hidden="true"
              sx={{ display: "inline-flex", animation: "spin 1s linear infinite" }}
            >
              <Loader2 size={16} aria-hidden="true" />
            </Box>
          ) : (
            <CheckCircle2 size={16} aria-hidden="true" />
          )}
          {pending ? "Marking complete…" : "Mark as complete"}
        </Button>
      </Box>
      {state?.message && !state.success ? (
        <Typography
          component="p"
          role="alert"
          sx={{
            fontSize: "0.875rem",
            lineHeight: "1.25rem",
            fontWeight: 600,
            color: "error.main",
          }}
        >
          {state.message}
        </Typography>
      ) : null}
    </Box>
  );
}
