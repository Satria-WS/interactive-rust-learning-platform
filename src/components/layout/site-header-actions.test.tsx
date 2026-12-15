import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";

let currentPath = "/paths";
vi.mock("next/navigation", () => ({
  usePathname: () => currentPath,
}));

import { SiteHeaderActions } from "./site-header-actions";

const logoutAction = async () => {};

describe("SiteHeaderActions", () => {
  it("keeps learner stats and profile actions on reference pages", () => {
    currentPath = "/cheatsheet";
    const html = renderToStaticMarkup(
      <SiteHeaderActions
        user={{ name: "Ferris", role: "STUDENT" }}
        stats={{ totalXp: 120, currentStreak: 3 }}
        logoutAction={logoutAction}
      />,
    );

    expect(html).toContain("Ferris");
    expect(html).toContain("120 XP");
    expect(html).toContain("Sign out");
    expect(html).not.toContain("Continue learning");
  });

  it("keeps learner stats and profile actions on learner pages", () => {
    currentPath = "/paths";
    const html = renderToStaticMarkup(
      <SiteHeaderActions
        user={{ name: "Ferris", role: "STUDENT" }}
        stats={{ totalXp: 120, currentStreak: 3 }}
        logoutAction={logoutAction}
      />,
    );

    expect(html).toContain("120 XP");
    expect(html).toContain("Ferris");
    expect(html).toContain("Sign out");
    expect(html).not.toContain("Continue learning");
  });

  it("shows public auth actions to guests", () => {
    currentPath = "/";
    const html = renderToStaticMarkup(
      <SiteHeaderActions
        user={null}
        stats={null}
        logoutAction={logoutAction}
      />,
    );

    expect(html).toContain("Sign in");
    expect(html).toContain("Start learning");
  });
});
