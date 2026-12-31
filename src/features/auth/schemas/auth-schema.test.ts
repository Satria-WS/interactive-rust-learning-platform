import { describe, expect, it } from "vitest";

import {
  forgotPasswordSchema,
  loginSchema,
  registerSchema,
  resetPasswordSchema,
} from "./auth-schema";

describe("loginSchema", () => {
  it("accepts a valid email and password", () => {
    const result = loginSchema.safeParse({
      email: "student@example.com",
      password: "secret123",
    });

    expect(result.success).toBe(true);
  });

  it("rejects an invalid email", () => {
    const result = loginSchema.safeParse({
      email: "not-an-email",
      password: "secret123",
    });

    expect(result.success).toBe(false);
  });

  it("rejects a password shorter than 8 characters", () => {
    const result = loginSchema.safeParse({
      email: "student@example.com",
      password: "short",
    });

    expect(result.success).toBe(false);
  });
});

describe("registerSchema", () => {
  it("accepts a valid registration and trims the name", () => {
    const result = registerSchema.safeParse({
      name: "  Ferris  ",
      email: "ferris@example.com",
      password: "rustacean1",
    });

    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.name).toBe("Ferris");
    }
  });

  it("rejects a name shorter than 2 characters", () => {
    const result = registerSchema.safeParse({
      name: "F",
      email: "ferris@example.com",
      password: "rustacean1",
    });

    expect(result.success).toBe(false);
  });

  it("rejects a password without a number", () => {
    const result = registerSchema.safeParse({
      name: "Ferris",
      email: "ferris@example.com",
      password: "onlyletters",
    });

    expect(result.success).toBe(false);
  });

  it("rejects a password without a letter", () => {
    const result = registerSchema.safeParse({
      name: "Ferris",
      email: "ferris@example.com",
      password: "12345678",
    });

    expect(result.success).toBe(false);
  });

  it("accepts the minimum eight-character password with a letter and number", () => {
    expect(
      registerSchema.safeParse({
        name: "Ferris",
        email: "ferris@example.com",
        password: "Testing1",
      }).success,
    ).toBe(true);
  });

  it("rejects a seven-character password even with a letter and number", () => {
    expect(
      registerSchema.safeParse({
        name: "Ferris",
        email: "ferris@example.com",
        password: "Testin1",
      }).success,
    ).toBe(false);
  });

  it("rejects an invalid email", () => {
    expect(
      registerSchema.safeParse({
        name: "Ferris",
        email: "not-an-email",
        password: "rustacean1",
      }).success,
    ).toBe(false);
  });
});


describe("forgotPasswordSchema", () => {
  it("accepts a valid email", () => {
    expect(
      forgotPasswordSchema.safeParse({ email: "student@example.com" }).success,
    ).toBe(true);
  });

  it("rejects an invalid email", () => {
    expect(
      forgotPasswordSchema.safeParse({ email: "nope" }).success,
    ).toBe(false);
  });
});

describe("resetPasswordSchema", () => {
  it("accepts matching strong passwords", () => {
    expect(
      resetPasswordSchema.safeParse({
        token: "token",
        newPassword: "rustacean1",
        confirmPassword: "rustacean1",
      }).success,
    ).toBe(true);
  });

  it("rejects mismatched passwords", () => {
    expect(
      resetPasswordSchema.safeParse({
        token: "token",
        newPassword: "rustacean1",
        confirmPassword: "rustacean2",
      }).success,
    ).toBe(false);
  });

  it("rejects a missing token", () => {
    expect(
      resetPasswordSchema.safeParse({
        token: "",
        newPassword: "rustacean1",
        confirmPassword: "rustacean1",
      }).success,
    ).toBe(false);
  });
});
