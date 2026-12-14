import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import LessonGuideSteps from "./lesson-guide-steps";

describe("LessonGuideSteps", () => {
  it("renders the Understand → Code → Check sequence without claiming progress", () => {
    const html = renderToStaticMarkup(<LessonGuideSteps checkCompleted={false} />);

    expect(html).toContain("Understand");
    expect(html).toContain("Code");
    expect(html).toContain("Check");
    expect(html).toContain("Lesson guide sequence");
    expect(html).not.toContain("completed");
    expect(html).not.toContain("bg-success-soft");
    expect(html).not.toContain("text-success");
  });

  it("marks only the Check step as completed when a run result exists", () => {
    const html = renderToStaticMarkup(<LessonGuideSteps checkCompleted={true} />);

    expect(html).toContain("bg-success-soft");
    expect(html).toContain("text-success");
    expect(html).toContain("completed");
    expect(html.match(/bg-success-soft/g)).toHaveLength(1);
    // Understand and Code stay neutral even when Check is done.
    expect(html).toContain('class="rounded border border-border bg-surface-muted px-1.5 py-0.5 text-xs text-muted-foreground">Understand');
    expect(html).toContain('class="rounded border border-border bg-surface-muted px-1.5 py-0.5 text-xs text-muted-foreground">Code');
  });

  it("never marks a step complete based on tab state alone", () => {
    // The sequence takes no tab input; completion comes only from a real
    // run/submit result. Simulate "learner only opened the Code/Output tabs"
    // by rendering with no run result.
    const html = renderToStaticMarkup(<LessonGuideSteps checkCompleted={false} />);

    expect(html).not.toContain("completed");
    expect(html).not.toContain("bg-success-soft");
  });
});