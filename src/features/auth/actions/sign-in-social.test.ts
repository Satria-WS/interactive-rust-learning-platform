import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  getEnabledProviders: vi.fn(),
  signInSocial: vi.fn(),
  redirect: vi.fn(),
  headers: vi.fn(async () => new Headers()),
}));

vi.mock("next/headers", () => ({ headers: mocks.headers }));
vi.mock("next/navigation", () => ({ redirect: mocks.redirect }));
vi.mock("@/lib/auth", () => ({
  auth: { api: { signInSocial: mocks.signInSocial } },
}));
vi.mock("@/features/auth/providers", () => ({
  getEnabledProviders: mocks.getEnabledProviders,
}));

import { signInWithProvider } from "./sign-in-social";

function formData(fields: Record<string, string>) {
  const data = new FormData();
  for (const [key, value] of Object.entries(fields)) {
    data.append(key, value);
  }
  return data;
}

beforeEach(() => {
  vi.clearAllMocks();
  mocks.redirect.mockImplementation(() => {
    throw new Error("NEXT_REDIRECT");
  });
});

describe("signInWithProvider", () => {
  it("rejects a provider that is not configured instead of throwing", async () => {
    mocks.getEnabledProviders.mockReturnValue([]);

    await expect(
      signInWithProvider(formData({ provider: "github" })),
    ).rejects.toThrow("NEXT_REDIRECT");

    expect(mocks.redirect).toHaveBeenCalledWith(
      "/login?error=provider_unavailable",
    );
    expect(mocks.signInSocial).not.toHaveBeenCalled();
  });

  it("ignores an unknown provider", async () => {
    await expect(
      signInWithProvider(formData({ provider: "evil" })),
    ).rejects.toThrow("NEXT_REDIRECT");

    expect(mocks.redirect).toHaveBeenCalledWith("/login");
    expect(mocks.signInSocial).not.toHaveBeenCalled();
  });

  it("redirects to the provider when it is enabled", async () => {
    mocks.getEnabledProviders.mockReturnValue(["github"]);
    mocks.signInSocial.mockResolvedValue({
      url: "https://github.com/login/oauth/authorize",
    });

    await expect(
      signInWithProvider(formData({ provider: "github", next: "/learn" })),
    ).rejects.toThrow("NEXT_REDIRECT");

    expect(mocks.signInSocial).toHaveBeenCalledWith({
      body: {
        provider: "github",
        callbackURL: "/learn",
        errorCallbackURL: "/login",
      },
      headers: expect.any(Headers),
    });
    expect(mocks.redirect).toHaveBeenCalledWith(
      "https://github.com/login/oauth/authorize",
    );
  });

  it("redirects back to login with an error when Better Auth fails", async () => {
    mocks.getEnabledProviders.mockReturnValue(["github"]);
    mocks.signInSocial.mockRejectedValue(new Error("provider unavailable"));
    const errorSpy = vi.spyOn(console, "error").mockImplementation(() => {});

    await expect(
      signInWithProvider(formData({ provider: "github" })),
    ).rejects.toThrow("NEXT_REDIRECT");

    expect(mocks.redirect).toHaveBeenCalledWith(
      "/login?error=social_sign_in_failed",
    );
    errorSpy.mockRestore();
  });
});
