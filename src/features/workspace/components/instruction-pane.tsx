"use client";

import { ScrollArea } from "@/components/ui/scroll-area";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function InstructionPane({
  contentMarkdown,
}: {
  contentMarkdown: string;
}) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Instructions</CardTitle>
      </CardHeader>
      <CardContent>
        <ScrollArea className="h-[300px]">
          <div className="whitespace-pre-wrap text-sm">
            {contentMarkdown}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  );
}