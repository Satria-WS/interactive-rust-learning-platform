import { describe, expect, it } from "vitest";

import {
  changePasswordSchema,
  deleteAccountSchema,
  updateProfileSchema,
} from "./profile-schema";

describe("updateProfileSchema", () => {
  it("trims and accepts a valid name", () => {
    const result = updateProfileSchema.safeParse({ name: "  Ferris  " });
    expect(result.success).toBe(true);
    if (result.success) expect(result.data.name).toBe("Ferris");
  });

  it("rejects a short name", () => {
    expect(updateProfileSchema.safeParse({ name: "F" }).success).toBe(false);
  });
});

describe("changePasswordSchema", () => {
  it("accepts matching strong passwords", () => {
    expect(
      changePasswordSchema.safeParse({
        currentPassword: "oldpassword1",
        newPassword: "rustacean1",
        confirmPassword: "rustacean1",
      }).success,
    ).toBe(true);
  });

  it("rejects a weak new password", () => {
    expect(
      changePasswordSchema.safeParse({
        currentPassword: "oldpassword1",
        newPassword: "short",
        confirmPassword: "short",
      }).success,
    ).toBe(false);
  });

  it("rejects mismatched passwords", () => {
    expect(
      changePasswordSchema.safeParse({
        currentPassword: "oldpassword1",
        newPassword: "rustacean1",
        confirmPassword: "rustacean2",
      }).success,
    ).toBe(false);
  });
});

describe("deleteAccountSchema", () => {
  it("requires a password", () => {
    expect(deleteAccountSchema.safeParse({ password: "x" }).success).toBe(true);
    expect(deleteAccountSchema.safeParse({ password: "" }).success).toBe(false);
  });
});
