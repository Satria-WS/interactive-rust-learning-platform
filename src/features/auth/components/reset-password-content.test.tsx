import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";

const navigation = vi.hoisted(() => ({
  searchParams: new URLSearchParams(),
}));

vi.mock("next/navigation", () => ({
  useSearchParams: () => navigation.searchParams,
}));

vi.mock("@/features/auth/actions/reset-password", () => ({
  resetPasswordAction: vi.fn(),
}));

import { ResetPasswordContent } from "./reset-password-content";

describe("ResetPasswordContent", () => {
  it("renders the token from the URL into the reset form", () => {
    navigation.searchParams = new URLSearchParams("token=abc123");

    const html = renderToStaticMarkup(<ResetPasswordContent />);

    expect(html).toContain("Enter and confirm your new password.");
    expect(html).toContain('name="token"');
    expect(html).toContain('value="abc123"');
  });

  it("shows the missing-token message when the URL has no token", () => {
    navigation.searchParams = new URLSearchParams();

    const html = renderToStaticMarkup(<ResetPasswordContent />);

    expect(html).toContain("This reset link is missing a token.");
    expect(html).not.toContain('name="token"');
  });

  it("treats repeated token parameters as an invalid link", () => {
    navigation.searchParams = new URLSearchParams("token=first&token=second");

    const html = renderToStaticMarkup(<ResetPasswordContent />);

    expect(html).toContain("This reset link is missing a token.");
    expect(html).not.toContain('value="first"');
    expect(html).not.toContain('value="second"');
  });
});
