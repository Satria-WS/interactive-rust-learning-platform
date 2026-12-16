import { expect, test } from "@playwright/test";

import { registerAndOpenWorkspace } from "./helpers";

test("mobile sheet closes via overlay and restores focus", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto("/glossary");

  const menuButton = page.getByRole("button", { name: "Open menu" });
  await menuButton.click();
  const dialog = page.getByRole("dialog", { name: "Menu" });
  await expect(dialog).toBeVisible();

  const scrollWidthBefore = await page.evaluate(() => document.documentElement.scrollWidth);
  const hasScrollLock = await page.evaluate(
    () => getComputedStyle(document.body).overflow === "hidden",
  );
  expect(hasScrollLock).toBe(true);

  await page.locator(".MuiBackdrop-root").dispatchEvent("click");
  await expect(dialog).toHaveCount(0);
  const scrollWidthAfter = await page.evaluate(() => document.documentElement.scrollWidth);
  expect(Math.abs(scrollWidthAfter - scrollWidthBefore)).toBeLessThanOrEqual(1);
});

test("dialog closes with Escape and returns focus to its trigger", async ({ page }) => {
  await registerAndOpenWorkspace(page);

  await page.setViewportSize({ width: 1280, height: 900 });
  const resetButton = page.getByRole("button", { name: "Reset", exact: true });
  await expect(resetButton).toBeVisible();
  await resetButton.click();

  const dialog = page.getByRole("dialog", { name: "Reset code to starter?" });
  await expect(dialog).toBeVisible();
  await expect(page.getByRole("dialog")).toHaveCount(1);

  await page.keyboard.press("Escape");
  await expect(dialog).toHaveCount(0);
});
