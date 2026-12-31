import { expect, test } from "@playwright/test";

import { registerAndOpenLearn } from "./helpers";

test("seeded content is reachable through the Rust Developer path", async ({
  page,
}) => {
  await registerAndOpenLearn(page);

  await page.goto("/paths");
  const pathLink = page.getByRole("link", { name: "Rust Developer" });
  await expect(pathLink).toBeVisible();
  await pathLink.click();

  await expect(page).toHaveURL(/\/paths\/rust-developer-core$/);
  await expect(
    page.getByRole("heading", { level: 1, name: "Rust Developer" }),
  ).toBeVisible();
  for (const course of [
    "Rust Fundamentals",
    "Rust Concept Guides",
    "Rust Beyond Basics",
  ]) {
    await expect(page.getByRole("link", { name: course })).toBeVisible();
  }
});

test("a seeded concept article can be completed", async ({ page }) => {
  await registerAndOpenLearn(page);

  await page.goto("/workspace/rust-concept-ownership-rules");
  await expect(
    page
      .getByRole("heading", { name: "Ownership: Rules, Moves, and Drops", level: 1 })
      .first(),
  ).toBeVisible();

  await page.getByRole("button", { name: "Mark as complete" }).click();
  await expect(
    page.getByText("Article completed", { exact: true }),
  ).toBeVisible({ timeout: 15_000 });
});

test("a seeded concept quiz is scored on the server", async ({ page }) => {
  await registerAndOpenLearn(page);
  await page.goto("/workspace/rust-concept-quiz-ownership");

  await expect(
    page.getByRole("heading", { name: "Ownership & Borrowing Checkpoint" }),
  ).toBeVisible();

  const answers = [
    "Ownership of the value moves to the new variable",
    "When its owner goes out of scope",
    "Any number of immutable references can coexist",
    "Only one mutable reference can be active at a time",
    "An active mutable reference prevents other references to the same value",
    "A mutable borrow of a `T`",
    "`fn f(value: String)`",
  ];
  for (const answer of answers) {
    await page.getByText(answer, { exact: true }).click();
  }

  await page.getByRole("button", { name: "Submit quiz" }).click();
  await expect(
    page.getByText(/^Quiz passed — 5\/5 \(100%\)$/),
  ).toBeVisible({ timeout: 15_000 });
});
