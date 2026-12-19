import { expect, type Page } from "@playwright/test";

export const WORKSPACE_LESSON_SLUG = "rust-fundamentals-printing-hello-world-01";

export async function registerAndOpenLearn(page: Page) {
  const suffix = `${Date.now()}-${Math.floor(Math.random() * 1_000_000)}`;
  const email = `e2e-${suffix}@example.com`;

  await page.goto("/register");
  await page.getByLabel("Name").fill("E2E Learner");
  await page.getByLabel("Email").fill(email);
  await page.locator("#register-password").fill("Testing123");
  await page.getByRole("button", { name: "Create account" }).click();
  await expect(page).toHaveURL(/\/learn$/);
  return email;
}

export async function registerAndOpenWorkspace(page: Page) {
  await registerAndOpenLearn(page);
  await page.goto(`/workspace/${WORKSPACE_LESSON_SLUG}`);
  await expect(
    page.getByRole("heading", { name: "Lesson instructions" }),
  ).toBeVisible({ timeout: 30_000 });
}
