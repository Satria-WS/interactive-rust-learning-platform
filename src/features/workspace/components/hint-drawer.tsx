"use client";

import { useRef, useState, useTransition } from "react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";
import { recordHintView } from "@/features/workspace/actions/record-hint-view";
import type { HintsJson } from "@/features/workspace/types/workspace.types";

export default function HintDrawer({
  hints,
  lessonSlug,
}: {
  hints: HintsJson;
  lessonSlug: string;
}) {
  const [open, setOpen] = useState(false);
  const reported = useRef(false);
  const [, startTransition] = useTransition();

  function handleOpenChange(nextOpen: boolean) {
    setOpen(nextOpen);

    if (nextOpen && !reported.current) {
      reported.current = true;
      startTransition(async () => {
        await recordHintView(lessonSlug);
      });
    }
  }

  if (hints.length === 0) return null;

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>
        <Button type="button" variant="outline" size="sm">
          Show hints
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Hints</DialogTitle>
          <DialogDescription>
            Read one hint at a time. Opening hints is recorded with your progress.
          </DialogDescription>
        </DialogHeader>
        <ScrollArea className="max-h-64">
          <ul className="space-y-2 pr-2 text-sm text-muted-foreground">
            {hints.map((hint, index) => (
              <li key={index} className="rounded-lg bg-surface-muted p-3">
                {hint}
              </li>
            ))}
          </ul>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
}
