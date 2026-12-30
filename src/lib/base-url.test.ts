import { afterEach, describe, expect, it } from "vitest";

import { resolveBaseUrl } from "./base-url";

const originalAuthUrl = process.env.BETTER_AUTH_URL;
const originalVercelUrl = process.env.VERCEL_URL;

afterEach(() => {
  if (originalAuthUrl === undefined) delete process.env.BETTER_AUTH_URL;
  else process.env.BETTER_AUTH_URL = originalAuthUrl;
  if (originalVercelUrl === undefined) delete process.env.VERCEL_URL;
  else process.env.VERCEL_URL = originalVercelUrl;
});

describe("resolveBaseUrl", () => {
  it("uses a valid BETTER_AUTH_URL", () => {
    process.env.BETTER_AUTH_URL = "https://karatrust.example.com";
    delete process.env.VERCEL_URL;
    expect(resolveBaseUrl().origin).toBe("https://karatrust.example.com");
  });

  it("strips quotes and whitespace from the env value", () => {
    process.env.BETTER_AUTH_URL = '  "https://karatrust.example.com"  ';
    delete process.env.VERCEL_URL;
    expect(resolveBaseUrl().origin).toBe("https://karatrust.example.com");
  });

  it("adds https to a scheme-less host", () => {
    process.env.BETTER_AUTH_URL = "karatrust.vercel.app";
    delete process.env.VERCEL_URL;
    expect(resolveBaseUrl().origin).toBe("https://karatrust.vercel.app");
  });

  it("falls back to VERCEL_URL when BETTER_AUTH_URL is malformed", () => {
    process.env.BETTER_AUTH_URL = "://not a url";
    process.env.VERCEL_URL = "karatrust.vercel.app";
    expect(resolveBaseUrl().origin).toBe("https://karatrust.vercel.app");
  });

  it("falls back to localhost when nothing valid is configured", () => {
    process.env.BETTER_AUTH_URL = "not a url";
    delete process.env.VERCEL_URL;
    expect(resolveBaseUrl().origin).toBe("http://localhost:3000");
  });
});
