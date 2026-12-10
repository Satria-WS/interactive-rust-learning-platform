"use client";

import { useRef, useState, useTransition } from "react";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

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

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>
        <Button type="button" variant="outline" size="sm">Show hints</Button>
      </DialogTrigger>
      <DialogContent>
        <h2 className="text-lg font-bold">Hints</h2>
        <ScrollArea className="max-h-64">
          <ul className="space-y-2 text-sm text-zinc-600">
            {hints.map((hint, index) => (
              <li key={index} className="rounded-lg bg-zinc-50 p-3">
                {hint}
              </li>
            ))}
          </ul>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
}