"use client";

import { ScrollArea } from "@/components/ui/scroll-area";

export default function TerminalOutputPane({
  stdout,
  stderr,
}: {
  stdout: string;
  stderr: string;
}) {
  const content = stdout + "\n" + stderr;

  return (
    <ScrollArea className="h-[200px]">
      <pre className="whitespace-pre-wrap text-sm text-zinc-700">{content}</pre>
    </ScrollArea>
  );
}