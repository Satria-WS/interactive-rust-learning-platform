import { expect, test } from "@playwright/test";

test("public landing page loads", async ({ page }) => {
  await page.goto("/");

  await expect(page).toHaveTitle(/KaratRust/);
  await expect(
    page.getByRole("heading", { level: 1 }),
  ).toBeVisible();
});

test("health endpoint reports database availability", async ({ request }) => {
  const response = await request.get("/api/health");

  expect(response.ok()).toBe(true);
  await expect(response.json()).resolves.toMatchObject({
    status: "ok",
    database: "ok",
  });
});
