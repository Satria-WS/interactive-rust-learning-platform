"use client";

import { Badge } from "@/components/ui/badge";

const DIFFICULTIES: Record<
  string,
  { label: string; variant: "success" | "warning" | "destructive" | "secondary" }
> = {
  BEGINNER: { label: "Beginner", variant: "success" },
  INTERMEDIATE: { label: "Intermediate", variant: "warning" },
  ADVANCED: { label: "Advanced", variant: "destructive" },
};

export function difficultyLabel(value: string): string {
  return DIFFICULTIES[value]?.label ?? value;
}

export function DifficultyBadge({ difficulty }: { difficulty: string }) {
  const entry = DIFFICULTIES[difficulty];
  return (
    <Badge variant={entry?.variant ?? "secondary"}>
      {entry?.label ?? difficulty}
    </Badge>
  );
}
