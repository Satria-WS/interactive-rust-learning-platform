import { renderToStaticMarkup } from "react-dom/server";
import { ThemeProvider } from "@mui/material/styles";
import { describe, expect, it, vi } from "vitest";

// `usePathname` reads router context; stub it so the client island can be
// rendered with renderToStaticMarkup, mirroring existing test conventions.
let currentPath = "/learn";
vi.mock("next/navigation", () => ({
  usePathname: () => currentPath,
}));

import theme from "@/lib/mui-theme";
import { PRIMARY_NAV_ITEMS } from "./primary-nav-items";
import { PrimaryDesktopNavigation } from "./primary-desktop-navigation";

function renderWithTheme(ui: React.ReactElement) {
  return renderToStaticMarkup(
    <ThemeProvider theme={theme}>{ui}</ThemeProvider>,
  );
}

function renderNav(pathname: string, ariaLabel = "Main navigation") {
  currentPath = pathname;
  return renderWithTheme(<PrimaryDesktopNavigation ariaLabel={ariaLabel} />);
}

/** Extract the rendered anchor tag for a given href (attribute order varies). */
function anchorWithHref(html: string, href: string): string {
  const anchors = html.match(/<a\b[^>]*>/g) ?? [];
  return anchors.find((anchor) => anchor.includes(`href="${href}"`)) ?? "";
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

  it("marks exactly the active route with aria-current", () => {
    const html = renderNav("/courses");

    expect(anchorWithHref(html, "/courses")).toContain('aria-current="page"');
    const activeCount = html.match(/aria-current="page"/g)?.length ?? 0;
    expect(activeCount).toBe(1);
  });

  it("activates a parent route on its subpages", () => {
    const html = renderNav("/courses/rust-fundamentals");

    expect(anchorWithHref(html, "/courses")).toContain('aria-current="page"');
  });

  it("leaves every link inactive on routes outside the primary navigation", () => {
    const html = renderNav("/profile");

    expect(html).not.toContain("aria-current");
  });
});