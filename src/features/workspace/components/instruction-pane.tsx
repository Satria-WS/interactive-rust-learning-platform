"use client";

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
    </div>
  );
}