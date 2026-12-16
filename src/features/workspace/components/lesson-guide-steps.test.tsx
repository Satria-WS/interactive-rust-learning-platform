import { describe, expect, it } from "vitest";

import { renderWithThemeProvider } from "@/lib/test-utils";
import LessonGuideSteps from "./lesson-guide-steps";

describe("LessonGuideSteps", () => {
  it("renders the Understand → Code → Check sequence without claiming progress", () => {
    const html = renderWithThemeProvider(<LessonGuideSteps checkCompleted={false} />);

    expect(html).toContain("Understand");
    expect(html).toContain("Code");
    expect(html).toContain("Check");
    expect(html).toContain("Lesson guide sequence");
    expect(html).not.toContain("completed");
  });

  it("marks only the Check step as completed when a run result exists", () => {
    const html = renderWithThemeProvider(<LessonGuideSteps checkCompleted={true} />);

    expect(html).toContain("completed");
    expect(html.match(/>completed</g)).toHaveLength(1);
    // Understand and Code stay neutral even when Check is done.
    expect(html.match(/>Understand</g)).toHaveLength(1);
    expect(html.match(/>Code</g)).toHaveLength(1);
  });

  it("never marks a step complete based on tab state alone", () => {
    // The sequence takes no tab input; completion comes only from a real
    // run/submit result. Simulate "learner only opened the Code/Output tabs"
    // by rendering with no run result.
    const html = renderWithThemeProvider(<LessonGuideSteps checkCompleted={false} />);

    expect(html).not.toContain("completed");
  });
});
