"use client";

import { useState } from "react";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

import type { HintsJson } from "@/features/workspace/types/workspace.types";

export default function HintDrawer({ hints }: { hints: HintsJson }) {
  const [open, setOpen] = useState(false);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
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