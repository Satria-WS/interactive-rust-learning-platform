import { expect, test } from "@playwright/test";

import { registerAndOpenWorkspace } from "./helpers";

test.describe("mobile navigation drawer", () => {
  test.use({ viewport: { width: 375, height: 812 } });

  test("opens the mobile drawer, navigates, and closes on Escape", async ({ page }) => {
    await page.goto("/");
    const menuButton = page.getByRole("button", { name: "Open menu" });
    await expect(menuButton).toBeVisible();
    await menuButton.click();

    const dialog = page.getByRole("dialog", { name: "Menu" });
    await expect(dialog).toBeVisible();
    await expect(page.getByRole("navigation", { name: "Mobile navigation" })).toBeVisible();

    await page.keyboard.press("Escape");
    await expect(dialog).toHaveCount(0);
    await expect(menuButton).toBeFocused();
  });
});

test.describe("workspace mobile tabs", () => {
  test.use({ viewport: { width: 375, height: 812 } });

  test("switches tabs and only mounts the active panel", async ({ page }) => {
    await registerAndOpenWorkspace(page);

    const instructionsTab = page.getByRole("tab", { name: "Instructions" });
    const codeTab = page.getByRole("tab", { name: "Code" });
    const outputTab = page.getByRole("tab", { name: "Output" });

    await expect(instructionsTab).toHaveAttribute("aria-selected", "true");
    await expect(page.getByRole("tabpanel")).toContainText("Lesson instructions");
    await expect(page.getByText("Run your code to see output here.")).toHaveCount(0);

    await codeTab.click();
    await expect(codeTab).toHaveAttribute("aria-selected", "true");
    await expect(page.getByRole("tabpanel")).not.toContainText("Lesson instructions");
    await expect(page.getByText("Run your code to see output here.")).toHaveCount(0);

    await outputTab.click();
    await expect(outputTab).toHaveAttribute("aria-selected", "true");
    await expect(page.getByRole("tabpanel")).toContainText("Output");
    await expect(page.getByText("Run your code to see output here.")).toBeVisible();
  });
});
