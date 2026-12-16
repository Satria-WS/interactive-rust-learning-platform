import { expect, test } from "@playwright/test";

import { registerAndOpenWorkspace } from "./helpers";

test("runner settings supports validation, reset, Done, and shortcut guard", async ({
  page,
}) => {
  await registerAndOpenWorkspace(page);
  await page.setViewportSize({ width: 1280, height: 900 });

  await page.getByRole("button", { name: /Runner settings:/ }).click();
  const dialog = page.getByRole("dialog", { name: "Runner settings" });
  await expect(dialog).toBeVisible();

  await dialog.getByLabel("Channel").selectOption("nightly");
  await dialog.getByLabel("Crates").fill("a, b, c, d, e, f, g, h, i, j, k");
  await expect(dialog.getByRole("alert")).toContainText("Use at most 10 crates.");

  await dialog.getByRole("button", { name: "Reset to defaults" }).click();
  await expect(dialog.getByLabel("Crates")).toHaveValue("");
  await expect(dialog.getByLabel("Channel")).toHaveValue("stable");

  await page.keyboard.press("Control+Enter");
  await expect(dialog).toBeVisible();

  await dialog.getByRole("button", { name: "Done" }).click();
  await expect(dialog).toHaveCount(0);
});
