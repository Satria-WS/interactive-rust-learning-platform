"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import Box from "@mui/material/Box";
import { Loader2, Trash2 } from "lucide-react";
import { toast } from "@/components/ui/toast";

import { Button } from "@/components/ui/button";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";
import { deleteCourse } from "@/features/admin-studio/actions/delete-course";
import { deleteLearningPath } from "@/features/admin-studio/actions/delete-learning-path";
import { deleteModule } from "@/features/admin-studio/actions/delete-module";
import type { ActionResponse } from "@/types/action-response";

type Kind = "course" | "module" | "path";

export function AdminDeleteControl({
  kind,
  id,
  name,
}: {
  kind: Kind;
  id: string;
  name: string;
}) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [pending, startTransition] = useTransition();

  function handleDelete() {
    const formData = new FormData();
    formData.set("id", id);
    startTransition(async () => {
      const action =
        kind === "course"
          ? deleteCourse
          : kind === "module"
            ? deleteModule
            : deleteLearningPath;
      const result: ActionResponse = await action(null, formData);
      if (result.success) {
        toast.success(result.message);
        setOpen(false);
        router.refresh();
      } else {
        toast.error(result.message);
      }
    });
  }

  return (
    <>
      <Button
        type="button"
        size="sm"
        variant="ghost"
        sx={{
          color: "error.main",
          "&:hover": { backgroundColor: (theme) => theme.palette.dangerSoft },
        }}
        onClick={() => setOpen(true)}
      >
        {pending ? (
          <Box
            component="span"
            aria-hidden="true"
            sx={{
              display: "inline-flex",
              animation: "spin 1s linear infinite",
            }}
          >
            <Loader2 size={16} aria-hidden="true" />
          </Box>
        ) : (
          <Trash2 size={16} aria-hidden="true" />
        )}
        Delete {kind}
      </Button>
      <ConfirmDialog
        open={open}
        onOpenChange={setOpen}
        title={`Delete ${kind} "${name}"?`}
        description={
          kind === "course"
            ? "This deletes the course, every module, every lesson, and all learner progress, submissions, and quiz attempts attached to those lessons. This cannot be undone."
            : kind === "module"
              ? "This deletes the module, every lesson inside it, and all learner progress and submissions for those lessons. This cannot be undone."
              : "This removes the learning path. Its courses, lessons, and learner progress remain available. This cannot be undone."
        }
        confirmLabel={`Delete ${kind}`}
        destructive
        pending={pending}
        onConfirm={handleDelete}
      />
    </>
  );
}
