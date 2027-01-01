import { expect, test } from "@playwright/test";

test.describe("security response headers", () => {
  test("sends an enforcing CSP and hardening headers on documents and APIs", async ({
    request,
  }) => {
    for (const path of [
      "/",
      "/login",
      "/api/health",
      "/this-page-does-not-exist",
    ]) {
      const response = await request.get(path);
      const headers = response.headers();
      const csp = headers["content-security-policy"];

      expect(csp, path).toBeTruthy();
      expect(csp).toContain("default-src 'self'");
      expect(csp).toContain("object-src 'none'");
      expect(csp).toContain("base-uri 'self'");
      expect(csp).toContain("frame-ancestors 'none'");
      expect(headers["content-security-policy-report-only"]).toBeUndefined();
      expect(headers["x-content-type-options"]).toBe("nosniff");
      expect(headers["x-frame-options"]).toBe("DENY");
      expect(headers["referrer-policy"]).toBeTruthy();
      expect(headers["strict-transport-security"]).toContain("max-age=");
    }
  });

  test("keeps the reset-password page private and without a referrer", async ({
    request,
  }) => {
    const response = await request.get("/reset-password?token=probe");

    expect(response.headers()["cache-control"]).toContain("no-store");
    expect(response.headers()["referrer-policy"]).toBe("no-referrer");
    expect(response.headers()["content-security-policy"]).toBeTruthy();
  });
});
