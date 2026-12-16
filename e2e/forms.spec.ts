import { expect, test } from "@playwright/test";

test("auth form surfaces validation errors and associates them with fields", async ({
  page,
}) => {
  await page.goto("/register");

  await page.getByLabel("Name").fill("Validation Tester");
  await page.getByLabel("Email").fill(`invalid-${Date.now()}@example.com`);
  const password = page.locator("#register-password");
  await password.fill("short");
  await page.getByRole("button", { name: "Create account" }).click();

  const alert = page.getByRole("alert").first();
  await expect(alert).toBeVisible();
  await expect(password).toHaveAttribute("aria-invalid", "true");
});

test("password visibility toggle switches the input type", async ({ page }) => {
  await page.goto("/login");
  const password = page.locator("#login-password");
  await password.fill("Secret123");

  const toggle = page.getByRole("button", { name: "Show password" });
  await expect(password).toHaveAttribute("type", "password");
  await toggle.click();
  await expect(password).toHaveAttribute("type", "text");
  await page.getByRole("button", { name: "Hide password" }).click();
  await expect(password).toHaveAttribute("type", "password");
});

test("native select values can be changed in the runner settings", async ({ page }) => {
  const { registerAndOpenWorkspace } = await import("./helpers");
  await registerAndOpenWorkspace(page);
  await page.setViewportSize({ width: 1280, height: 900 });

  await page.getByRole("button", { name: /Runner settings:/ }).click();
  const dialog = page.getByRole("dialog", { name: "Runner settings" });
  await expect(dialog).toBeVisible();

  const edition = dialog.getByLabel("Edition");
  await edition.selectOption("2024");
  await expect(edition).toHaveValue("2024");
});
