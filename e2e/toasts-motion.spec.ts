import { expect, test } from "@playwright/test";

import { registerAndOpenWorkspace } from "./helpers";

test("toast appears top-right and reduced motion suppresses animation", async ({
  page,
}) => {
  await registerAndOpenWorkspace(page);
  await page.setViewportSize({ width: 1280, height: 900 });

  await page.getByRole("button", { name: "Reset", exact: true }).click();
  const confirmDialog = page.getByRole("dialog", { name: "Reset code to starter?" });
  await confirmDialog.getByRole("button", { name: "Reset code" }).click();
  await expect(page.getByRole("dialog", { name: "Reset code to starter?" })).toHaveCount(0);

  const toast = page.getByRole("status").filter({ hasText: "Code reset to the starter template." });
  await expect(toast).toBeVisible();
  const box = await toast.boundingBox();
  const viewport = page.viewportSize();
  expect(box).not.toBeNull();
  expect(viewport).not.toBeNull();
  if (box && viewport) {
    expect(box.x + box.width).toBeGreaterThan(viewport.width - 100);
    expect(box.y).toBeLessThan(120);
  }

  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const duration = await page.evaluate(() => {
    const probe = document.createElement("span");
    probe.className = "test-bar-segment";
    document.body.appendChild(probe);
    const value = getComputedStyle(probe).animationDuration;
    probe.remove();
    return value;
  });
  expect(parseFloat(duration)).toBeLessThan(0.05);
});
