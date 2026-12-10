"use client";

import Link from "next/link";

import { ScrollArea } from "@/components/ui/scroll-area";
import MarkdownContent from "@/components/markdown-content";
import HintDrawer from "@/features/workspace/components/hint-drawer";

export default function InstructionPane({
  contentMarkdown,
  hints,
  lessonSlug,
}: {
  contentMarkdown: string;
  hints: string[];
  lessonSlug: string;
}) {
  return (
    <div className="flex h-full min-h-0 flex-col gap-3 p-3">
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-sm font-bold">Lesson instructions</h2>
        {hints.length > 0 ? (
          <HintDrawer hints={hints} lessonSlug={lessonSlug} />
        ) : null}
      </div>
      <div className="flex min-h-0 flex-1 flex-col overflow-hidden rounded-xl border border-border bg-surface">
        <div className="border-b border-border px-4 py-3">
          <h3 className="text-sm font-semibold text-foreground">
            Read and complete
          </h3>
        </div>
        <ScrollArea className="min-h-0 flex-1">
          <div className="p-4">
            <MarkdownContent content={contentMarkdown} />
          </div>
        </ScrollArea>
      </div>
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs">
        <span className="font-semibold text-muted-foreground">Rust reference</span>
        <Link
          href="/cheatsheet"
          className="font-medium text-brand underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          Cheatsheet
        </Link>
        <Link
          href="/glossary"
          className="font-medium text-brand underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          Glossary
        </Link>
        <Link
          href="/cheatsheet#common-errors"
          className="font-medium text-brand underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          Common errors
        </Link>
      </div>
    </div>
  );
}
