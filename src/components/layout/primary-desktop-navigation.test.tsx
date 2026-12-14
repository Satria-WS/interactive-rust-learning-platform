import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";

// `usePathname` reads router context; stub it so the client island can be
// rendered with renderToStaticMarkup, mirroring existing test conventions.
let currentPath = "/learn";
vi.mock("next/navigation", () => ({
  usePathname: () => currentPath,
}));

import { PRIMARY_NAV_ITEMS } from "./primary-nav-items";
import { PrimaryDesktopNavigation } from "./primary-desktop-navigation";

function renderNav(pathname: string, ariaLabel = "Main navigation") {
  currentPath = pathname;
  return renderToStaticMarkup(<PrimaryDesktopNavigation ariaLabel={ariaLabel} />);
}

describe("PrimaryDesktopNavigation", () => {
  it("renders the shared primary items in order with the given accessible label", () => {
    const html = renderNav("/learn");

    expect(html).toContain('aria-label="Main navigation"');
    const labels = PRIMARY_NAV_ITEMS.map((item) => item.label);
    const rendered = labels.map((label) => html.indexOf(`>${label}<`));
    expect(rendered.every((index) => index > -1)).toBe(true);
    expect(rendered).toEqual([...rendered].sort((a, b) => a - b));
  });

  it("honors a different accessible nav label", () => {
    const html = renderNav("/learn", "Public navigation");

    expect(html).toContain('aria-label="Public navigation"');
    expect(html).not.toContain('aria-label="Main navigation"');
  });

  it("marks the active route with aria-current and the active classes", () => {
    const html = renderNav("/courses");

    expect(html).toMatch(/aria-current="page"[^>]*href="\/courses"/);
    expect(html).toContain("bg-brand-soft text-brand");
    const activeCount = html.match(/aria-current="page"/g)?.length ?? 0;
    expect(activeCount).toBe(1);
  });

  it("activates a parent route on its subpages", () => {
    const html = renderNav("/courses/rust-fundamentals");

    expect(html).toMatch(/aria-current="page"[^>]*href="\/courses"/);
  });

  it("leaves every link inactive on routes outside the primary navigation", () => {
    const html = renderNav("/profile");

    expect(html).not.toContain("aria-current");
    expect(html).toContain("text-muted-foreground");
  });
});