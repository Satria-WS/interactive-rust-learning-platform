"use client";

import { CheckCircle2 } from "lucide-react";

const chipClassName =
  "rounded border border-border bg-surface-muted px-1.5 py-0.5 text-xs text-muted-foreground";

/**
 * Compact Understand → Code → Check sequence for the lesson guide.
 *
 * Only `checkCompleted` can indicate progress, and it is wired to real
 * workspace state (a run/submit result exists). Opening or switching a
 * mobile tab never marks a step: there is no reliable authored state for
 * "read the instructions" or "wrote code", so those steps stay neutral.
 */
export default function LessonGuideSteps({
  checkCompleted,
}: {
  checkCompleted: boolean;
}) {
  return (
    <div
      className="flex flex-wrap items-center gap-1.5"
      aria-label="Lesson guide sequence: understand, code, check"
    >
      <span className={chipClassName}>Understand</span>
      <span aria-hidden="true" className="text-xs text-muted-foreground/60">
        →
      </span>
      <span className={chipClassName}>Code</span>
      <span aria-hidden="true" className="text-xs text-muted-foreground/60">
        →
      </span>
      {checkCompleted ? (
        <span className="inline-flex items-center gap-1 rounded border border-success/30 bg-success-soft px-1.5 py-0.5 text-xs font-semibold text-success">
          <CheckCircle2 className="size-3.5" aria-hidden="true" />
          Check
          <span className="sr-only">completed</span>
        </span>
      ) : (
        <span className={chipClassName}>Check</span>
      )}
    </div>
  );
}