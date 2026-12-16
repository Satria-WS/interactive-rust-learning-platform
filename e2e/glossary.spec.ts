import { expect, test } from "@playwright/test";

test("glossary search finds new terms and long examples stay within mobile viewport", async ({
  page,
}) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto("/glossary");

  const search = page.getByRole("searchbox", { name: "Search terms" });
  await search.fill("HashMap");
  await expect(page.getByText("HashMap", { exact: true })).toBeVisible();
  await expect(page.locator('p[role="status"]')).toContainText("1 of");

  await search.fill("");
  const hasHorizontalOverflow = await page.evaluate(
    () => document.documentElement.scrollWidth > window.innerWidth,
  );
  expect(hasHorizontalOverflow).toBe(false);

  const resultExample = page.locator("#result pre");
  await expect(resultExample).toHaveCSS("overflow-x", "auto");
  const exampleCanScrollHorizontally = await resultExample.evaluate(
    (element) => element.scrollWidth > element.clientWidth,
  );
  expect(exampleCanScrollHorizontally).toBe(true);
});

test("cheatsheet concepts link to their glossary definitions", async ({ page }) => {
  for (const { route, slug } of [
    { route: "/cheatsheet/functions", slug: "closure" },
    { route: "/cheatsheet/collections", slug: "hashmap" },
    { route: "/cheatsheet/ownership", slug: "borrow-checker" },
    { route: "/cheatsheet/basics", slug: "shadowing" },
  ]) {
    await page.goto(route);
    const glossaryLink = page.locator(`a[href="/glossary#${slug}"]`);
    await expect(glossaryLink).toBeVisible();
    await glossaryLink.click();
    await expect(page).toHaveURL(new RegExp(`/glossary#${slug}$`));
    await expect(page.locator(`#${slug}`)).toBeVisible();
  }
});
