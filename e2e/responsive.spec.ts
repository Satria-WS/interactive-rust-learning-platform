import { expect, test } from "@playwright/test";

for (const width of [375, 768, 1024, 1280]) {
  test(`key public pages fit at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });

    for (const route of ["/", "/glossary", "/cheatsheet"]) {
      await page.goto(route);
      await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth > window.innerWidth,
      );
      expect(overflow, `${route} at ${width}px`).toBe(false);
    }

    const desktopNav = page.getByRole("navigation", { name: "Main navigation" });
    if (width >= 1024) {
      await expect(desktopNav).toBeVisible();
    } else {
      await expect(desktopNav).toBeHidden();
    }
  });
}
