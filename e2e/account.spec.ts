import { expect, test, type Page } from "@playwright/test";

import { testDb } from "./db";
import { createTestEmail, registerAccount } from "./helpers";

const createdEmails = new Set<string>();

function trackEmail(email: string) {
  createdEmails.add(email.toLowerCase());
}

async function signOut(page: Page) {
  await page.getByRole("button", { name: "Sign out" }).click();
  await expect(page).toHaveURL(/\/login\?signedOut=1$/);
}

async function signIn(page: Page, email: string, password: string) {
  const loginForm = page.locator('form:has(#login-email)');
  await loginForm.locator("#login-email").fill(email);
  await loginForm.locator("#login-password").fill(password);
  await loginForm.getByRole("button", { name: "Sign in" }).click();
  await expect(page).toHaveURL(/\/learn$/);
}

test.afterEach(async () => {
  if (createdEmails.size === 0) return;
  const emails = [...createdEmails];
  createdEmails.clear();
  await testDb.user.deleteMany({ where: { email: { in: emails } } });
  await testDb.verification.deleteMany({
    where: { identifier: { in: emails } },
  });
});

test.afterAll(async () => {
  await testDb.$disconnect();
});

test.describe("account creation", () => {
  test("creates an account with a session and hashes the password", async ({
    page,
  }) => {
    const email = createTestEmail("account");
    trackEmail(email);

    const account = await registerAccount(page, {
      name: "Account Tester",
      email,
      password: "Testing1",
    });

    await expect(page).toHaveURL(/\/learn$/);
    await expect(page.getByText("Verify your email", { exact: true })).toBeVisible();

    const user = await testDb.user.findUnique({
      where: { email },
      include: { accounts: true, sessions: true },
    });
    expect(user).not.toBeNull();
    if (!user) return;

    expect(user.name).toBe("Account Tester");
    expect(user.role).toBe("STUDENT");
    expect(user.totalXp).toBe(0);
    expect(user.emailVerified).toBe(false);
    expect(user.sessions.length).toBeGreaterThan(0);

    const credential = user.accounts.find(
      (entry) => entry.providerId === "credential",
    );
    expect(credential?.password).toBeTruthy();
    expect(credential?.password).not.toBe(account.password);
    expect(credential?.password?.length).toBeGreaterThan(40);

    const sessionCookie = (await page.context().cookies()).find((cookie) =>
      cookie.name.includes("session_token"),
    );
    expect(sessionCookie).toBeTruthy();
    expect(sessionCookie?.httpOnly).toBe(true);
  });

  test("redirects an already signed-in visitor away from /register", async ({
    page,
  }) => {
    const email = createTestEmail("account-redirect");
    trackEmail(email);

    await registerAccount(page, { email });
    await page.goto("/register");

    await expect(page).toHaveURL(/\/learn$/);
  });

  test("signs out and signs back in with the new credentials", async ({
    page,
  }) => {
    const email = createTestEmail("account-login");
    trackEmail(email);
    const password = "Testing123";

    await registerAccount(page, { email, password });
    await signOut(page);
    await signIn(page, email, password);

    await expect(page).toHaveURL(/\/learn$/);
  });

  test("rejects a duplicate email even when its casing differs", async ({
    page,
  }) => {
    const email = createTestEmail("account-duplicate");
    const uppercaseEmail = email.toUpperCase();
    trackEmail(email);
    trackEmail(uppercaseEmail);

    await registerAccount(page, { email, name: "Original Learner" });
    await signOut(page);
    await page.goto("/register");

    await page.locator("#register-name").fill("Duplicate Learner");
    await page.locator("#register-email").fill(uppercaseEmail);
    await page.locator("#register-password").fill("Testing123");
    await page.getByRole("button", { name: "Create account" }).click();

    await expect(page).toHaveURL(/\/register$/);
    await expect(
      page.getByText("An account with this email may already exist.", {
        exact: true,
      }),
    ).toBeVisible();

    const matchingUsers = await testDb.user.findMany({
      where: { email: { in: [email, uppercaseEmail] } },
      select: { name: true },
    });
    expect(matchingUsers).toHaveLength(1);
    expect(matchingUsers[0]?.name).toBe("Original Learner");
  });

  test("shows server-side field errors for invalid registration data", async ({
    page,
  }) => {
    const email = `invalid-${Date.now()}@example.c`;

    await page.goto("/register");
    await page.locator("#register-name").fill("A");
    await page.locator("#register-email").fill(email);
    await page.locator("#register-password").fill("short");
    await page.getByRole("button", { name: "Create account" }).click();

    await expect(page).toHaveURL(/\/register$/);
    await expect(
      page.getByText("Please correct the highlighted fields.", { exact: true }),
    ).toBeVisible();
    await expect(page.getByText("Name must be at least 2 characters")).toBeVisible();
    await expect(page.getByText("Enter a valid email address")).toBeVisible();
    await expect(page.getByText("Password must be at least 8 characters")).toBeVisible();
    await expect(
      await testDb.user.findFirst({ where: { email } }),
    ).toBeNull();
  });

  test("ignores role and XP fields injected into the registration form", async ({
    page,
  }) => {
    const email = createTestEmail("account-privilege");
    trackEmail(email);

    await page.goto("/register");
    await page.locator("#register-name").fill("Privilege Tester");
    await page.locator("#register-email").fill(email);
    await page.locator("#register-password").fill("Testing123");
    await page
      .locator('form:has(input[name="email"])')
      .evaluate((form) => {
        for (const [name, value] of [
          ["role", "ADMIN"],
          ["totalXp", "9999"],
        ]) {
          const input = document.createElement("input");
          input.type = "hidden";
          input.name = name;
          input.value = value;
          form.appendChild(input);
        }
      });

    await page.getByRole("button", { name: "Create account" }).click();
    await expect(page).toHaveURL(/\/learn$/);

    const user = await testDb.user.findUnique({
      where: { email },
      select: { role: true, totalXp: true },
    });
    expect(user).toEqual({ role: "STUDENT", totalXp: 0 });
  });

  test("renders an HTML-like name as text instead of executing it", async ({
    page,
  }) => {
    const email = createTestEmail("account-xss");
    const injectedName = '<img src=x onerror="window.__xss=1">';
    trackEmail(email);

    await registerAccount(page, { email, name: injectedName });

    await expect(page).toHaveURL(/\/learn$/);
    expect(await page.locator("body").innerText()).toContain(injectedName);
    expect(
      await page.evaluate(
        () => (window as unknown as { __xss?: unknown }).__xss,
      ),
    ).toBeUndefined();
  });
});
