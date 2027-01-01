import { expect, test } from "@playwright/test";

test("public landing page loads", async ({ page }) => {
  await page.goto("/");

  await expect(page).toHaveTitle(/KaratRust/);
  await expect(
    page.getByRole("heading", { level: 1 }),
  ).toBeVisible();
});

test("landing lesson preview simulates a passing run and resets", async ({
  page,
}) => {
  await page.goto("/");

  const status = page.getByRole("main").getByRole("status");
  await expect(status).toHaveText("Ready when you are");
  await expect(page.getByRole("button", { name: "Run tests" })).toBeEnabled();

  await page.getByRole("button", { name: "Run tests" }).click();
  await expect(page.getByRole("button", { name: "Running…" })).toBeDisabled();
  await expect(status).toHaveText("2 / 2 tests passed");
  await expect(page.getByText("Hello, Rust!", { exact: true })).toBeVisible();
  await expect(page.getByRole("button", { name: "Run again" })).toBeEnabled();

  await page.getByRole("button", { name: "Reset preview" }).click();
  await expect(status).toHaveText("Ready when you are");
  await expect(page.getByRole("button", { name: "Run tests" })).toBeEnabled();
});

test("public reference tabs keep the shared header mounted", async ({ page }) => {
  await page.goto("/");

  const headerBefore = await page.getByRole("banner").elementHandle();
  if (!headerBefore) {
    throw new Error("Expected the shared site header to render.");
  }

  for (const [label, href] of [
    ["Cheatsheet", "/cheatsheet"],
    ["Syllabus", "/syllabus"],
    ["Glossary", "/glossary"],
  ]) {
    await page
      .getByRole("navigation", { name: "Main navigation" })
      .getByRole("link", { name: label })
      .click();
    await expect(page).toHaveURL(new RegExp(`${href}$`));

    const headerAfter = await page.getByRole("banner").elementHandle();
    if (!headerAfter) {
      throw new Error(`Expected the shared header after navigating to ${href}.`);
    }

    expect(
      await headerBefore.evaluate((before, after) => before === after, headerAfter),
    ).toBe(true);
    await expect(
      page
        .getByRole("navigation", { name: "Main navigation" })
        .getByRole("link", { name: label }),
    ).toHaveAttribute("aria-current", "page");
  }
});

test("health endpoint reports generic availability without internal details", async ({
  request,
}) => {
  const response = await request.get("/api/health");

  expect(response.ok()).toBe(true);
  expect(response.headers()["cache-control"]).toContain("no-store");
  const body = await response.json();
  expect(body).toEqual({ status: "ok" });
  expect(JSON.stringify(body)).not.toContain("database");
});
