"use client";

import Link from "next/link";

import { ScrollArea } from "@/components/ui/scroll-area";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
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
        <HintDrawer hints={hints} lessonSlug={lessonSlug} />
      </div>
      <Card className="min-h-0 flex-1">
        <CardHeader className="pb-3">
          <CardTitle className="text-base">Read and complete</CardTitle>
        </CardHeader>
        <CardContent className="h-[calc(100%-4rem)]">
          <ScrollArea className="h-full">
            <MarkdownContent content={contentMarkdown} />
          </ScrollArea>
        </CardContent>
      </Card>
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs">
        <span className="font-semibold text-zinc-500">Rust reference</span>
        <Link
          href="/cheatsheet"
          className="font-medium text-orange-700 underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-950"
        >
          Cheatsheet
        </Link>
        <Link
          href="/glossary"
          className="font-medium text-orange-700 underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-950"
        >
          Glossary
        </Link>
        <Link
          href="/cheatsheet#common-errors"
          className="font-medium text-orange-700 underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-950"
        >
          Common errors
        </Link>
      </div>
    </div>
  );
}