import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import { Tabs, TabsList, TabsTrigger } from "./tabs";

function renderTrigger() {
  return renderToStaticMarkup(
    <Tabs defaultValue="code">
      <TabsList>
        <TabsTrigger value="code">Code</TabsTrigger>
      </TabsList>
    </Tabs>,
  );
}

describe("TabsTrigger", () => {
  it("keeps dimensions stable across states: reserved border, consistent font weight", () => {
    const html = renderTrigger();

    expect(html).toContain("border border-transparent");
    expect(html).toContain("font-semibold");
    // No active-only weight/padding/size utilities that change geometry.
    expect(html).not.toContain("font-bold");
    expect(html).not.toContain("transition-all");
  });

  it("animates only colors, shadow, and the transform-only active indicator", () => {
    const html = renderTrigger();

    expect(html).toContain(
      "transition-[color,background-color,border-color,box-shadow]",
    );
    // Decorative underline pseudo-element: fixed size, transform-only animation.
    expect(html).toContain("before:scale-x-0");
    expect(html).toContain("data-[state=active]:before:scale-x-100");
    expect(html).toContain("before:transition-transform");
    // The indicator must not block clicks on the trigger.
    expect(html).toContain("before:pointer-events-none");
  });

  it("preserves focus-visible, disabled, and active-state styling", () => {
    const html = renderTrigger();

    expect(html).toContain("focus-visible:ring-2");
    expect(html).toContain("disabled:opacity-50");
    expect(html).toContain("data-[state=active]:bg-surface");
    expect(html).toContain("data-[state=active]:text-foreground");
    expect(html).toContain("data-[state=active]:shadow-sm");
  });
});