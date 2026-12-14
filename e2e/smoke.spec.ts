import { expect, test } from "@playwright/test";

test("public landing page loads", async ({ page }) => {
  await page.goto("/");

  await expect(page).toHaveTitle(/KaratRust/);
  await expect(
    page.getByRole("heading", { level: 1 }),
  ).toBeVisible();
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

test("health endpoint reports database availability", async ({ request }) => {
  const response = await request.get("/api/health");

  expect(response.ok()).toBe(true);
  await expect(response.json()).resolves.toMatchObject({
    status: "ok",
    database: "ok",
  });
});
