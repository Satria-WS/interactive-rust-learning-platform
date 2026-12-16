"use client";

import { Badge } from "@/components/ui/badge";

const TYPES: Record<
  string,
  { label: string; variant: "default" | "info" | "secondary" }
> = {
  CODING: { label: "Coding", variant: "default" },
  QUIZ: { label: "Quiz", variant: "info" },
  ARTICLE: { label: "Article", variant: "secondary" },
};

export function LessonTypeBadge({ type }: { type: string }) {
  const entry = TYPES[type];
  return (
    <Badge variant={entry?.variant ?? "secondary"}>
      {entry?.label ?? type}
    </Badge>
  );
}
