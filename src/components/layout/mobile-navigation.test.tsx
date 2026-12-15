import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";

// `usePathname` reads router context; stub it so the client islands can be
// rendered with renderToStaticMarkup. Menu open/close is interactive DOM
// behavior covered by the browser check, not by static rendering.
let currentPath = "/learn";
vi.mock("next/navigation", () => ({
  usePathname: () => currentPath,
}));

import { SiteMobileNavigation } from "./site-mobile-navigation";

const logoutAction = async () => {};

describe("mobile navigation triggers", () => {
  it("starts closed with an accessible label for signed-in users", () => {
    currentPath = "/cheatsheet";
    const html = renderToStaticMarkup(
      <SiteMobileNavigation
        user={{ name: "Ferris", role: "STUDENT" }}
        logoutAction={logoutAction}
      />,
    );

    expect(html).toContain('aria-label="Open main menu"');
    expect(html).toContain('aria-expanded="false"');
  });

  it("starts closed with an accessible label for guests", () => {
    currentPath = "/";
    const html = renderToStaticMarkup(
      <SiteMobileNavigation user={null} logoutAction={logoutAction} />,
    );

    expect(html).toContain('aria-label="Open menu"');
    expect(html).toContain('aria-expanded="false"');
  });
});