import { expect, type Page } from "@playwright/test";

export const WORKSPACE_LESSON_SLUG = "rust-fundamentals-printing-hello-world-01";
export const DEFAULT_TEST_PASSWORD = "Testing123";

export function createTestEmail(prefix = "e2e") {
  const suffix = `${Date.now()}-${Math.floor(Math.random() * 1_000_000)}`;
  return `${prefix}-${suffix}@example.com`;
}

export async function registerAccount(
  page: Page,
  overrides: Partial<{
    name: string;
    email: string;
    password: string;
  }> = {},
) {
  const account = {
    name: overrides.name ?? "E2E Learner",
    email: overrides.email ?? createTestEmail(),
    password: overrides.password ?? DEFAULT_TEST_PASSWORD,
  };

  await page.goto("/register");
  await page.locator("#register-name").fill(account.name);
  await page.locator("#register-email").fill(account.email);
  await page.locator("#register-password").fill(account.password);
  await page.getByRole("button", { name: "Create account" }).click();
  await expect(page).toHaveURL(/\/learn$/);
  await expect(
    page.getByRole("heading", { name: "Your learning dashboard" }),
  ).toBeVisible({ timeout: 30_000 });
  return account;
}

export async function registerAndOpenLearn(page: Page) {
  const account = await registerAccount(page);
  return account.email;
}

export async function registerAndOpenWorkspace(page: Page) {
  await registerAndOpenLearn(page);
  await page.goto(`/workspace/${WORKSPACE_LESSON_SLUG}`);
  await expect(
    page.getByRole("heading", { name: "Lesson instructions" }),
  ).toBeVisible({ timeout: 30_000 });
}
