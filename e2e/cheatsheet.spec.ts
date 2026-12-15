import { expect, test } from "@playwright/test";

test("catalog filters topics and opens a category detail page", async ({
  page,
}) => {
  await page.goto("/cheatsheet");

  await expect(
    page.getByRole("heading", { name: "Cheatsheets", level: 1 }),
  ).toBeVisible();
  await expect(
    page.getByRole("link", { name: /Basics.*quick references/ }),
  ).toBeVisible();

  await page.getByRole("searchbox", { name: "Search cheatsheets" }).fill("HashMap");
  await expect(
    page.getByRole("link", { name: /Strings & collections.*quick references/ }),
  ).toBeVisible();
  await expect(
    page.getByRole("link", { name: /Basics.*quick references/ }),
  ).toHaveCount(0);

  await page.getByRole("searchbox", { name: "Search cheatsheets" }).clear();
  await page
    .getByRole("navigation", { name: "Cheatsheet categories" })
    .getByRole("button", { name: "Basics" })
    .click();
  await expect(
    page.getByRole("link", { name: /Basics.*quick references/ }),
  ).toBeVisible();
  await expect(
    page.getByRole("link", { name: /Functions.*quick references/ }),
  ).toHaveCount(0);

  await page.getByRole("link", { name: /Basics.*quick references/ }).click();
  await expect(page).toHaveURL(/\/cheatsheet\/basics$/);
  await expect(
    page.getByRole("heading", { name: "Immutable and mutable bindings" }),
  ).toBeVisible();
});

test("category details preserve copy controls and the glossary link", async ({
  page,
  context,
}) => {
  await page.goto("/cheatsheet/ownership");

  await expect(page.getByRole("heading", { name: "Ownership & borrowing" })).toBeVisible();
  await expect(
    page.locator("main").getByRole("link", { name: "Glossary" }).first(),
  ).toHaveAttribute("href", "/glossary#ownership");

  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  const copyButton = page.getByRole("button", {
    name: "Copy the Ownership code snippet",
  });
  await copyButton.click();
  await expect(copyButton).toContainText("Copied");
});

test("compiler errors have a detail route and legacy catalog anchors", async ({
  page,
}) => {
  await page.goto("/cheatsheet/common-errors#borrow-checker");

  await expect(page).toHaveURL(/\/cheatsheet\/common-errors#borrow-checker$/);
  await expect(
    page.getByRole("heading", { name: "Borrow checker" }),
  ).toBeVisible();
  await expect(
    page.getByRole("link", { name: "rustc --explain E0502" }),
  ).toHaveAttribute(
    "href",
    "https://doc.rust-lang.org/error_codes/E0502.html",
  );

  await page.goto("/cheatsheet#borrow-checker");
  await expect(page).toHaveURL(/\/cheatsheet#borrow-checker$/);
  await expect(page.locator("#borrow-checker")).toBeVisible();
});

test("unknown cheatsheet slugs return not found", async ({ page }) => {
  await page.goto("/cheatsheet/not-a-rust-topic");

  await expect(
    page.getByRole("heading", { name: "Page not found" }),
  ).toBeVisible();
});

test("catalog cards and filters fit a mobile viewport", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto("/cheatsheet");

  await expect(
    page.getByRole("group", { name: "Filter by category" }),
  ).toBeVisible();
  await expect(
    page.getByRole("link", { name: /Common compiler errors/ }),
  ).toBeVisible();
  const hasHorizontalOverflow = await page.evaluate(
    () => document.documentElement.scrollWidth > window.innerWidth,
  );
  expect(hasHorizontalOverflow).toBe(false);
});
