import { prismaAdapter } from "@better-auth/prisma-adapter";
import { betterAuth } from "better-auth";
import { nextCookies } from "better-auth/next-js";

import { resolveBaseUrl } from "@/lib/base-url";
import { db } from "@/lib/db";
import { sendEmail } from "@/lib/email";

const socialProviders: {
  github?: { clientId: string; clientSecret: string };
  google?: { clientId: string; clientSecret: string };
} = {};

const databaseUrl = process.env.DATABASE_URL ?? "";
const databaseProvider =
  databaseUrl.startsWith("postgresql://") || databaseUrl.startsWith("postgres://")
    ? "postgresql"
    : "sqlite";

if (process.env.GITHUB_CLIENT_ID && process.env.GITHUB_CLIENT_SECRET) {
  socialProviders.github = {
    clientId: process.env.GITHUB_CLIENT_ID,
    clientSecret: process.env.GITHUB_CLIENT_SECRET,
  };
}

if (process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET) {
  socialProviders.google = {
    clientId: process.env.GOOGLE_CLIENT_ID,
    clientSecret: process.env.GOOGLE_CLIENT_SECRET,
  };
}

export const auth = betterAuth({
  database: prismaAdapter(db, {
    provider: databaseProvider,
  }),
  baseURL: resolveBaseUrl().origin,
  secret: process.env.BETTER_AUTH_SECRET,
  session: {
    // Keep learners signed in for 30 days. This value also sets the
    // `Max-Age` of the persistent `better-auth.session_token` cookie.
    expiresIn: 60 * 60 * 24 * 30,
    updateAge: 60 * 60 * 24,
  },
  emailAndPassword: {
    enabled: true,
    sendResetPassword: async ({ user, url }) => {
      await sendEmail({
        to: user.email,
        subject: "Reset your KaratRust password",
        text: `Open this link to reset your password:\n\n${url}`,
      });
    },
  },
  emailVerification: {
    sendVerificationEmail: async ({ user, url }) => {
      const verificationUrl = new URL(url);
      verificationUrl.searchParams.set("callbackURL", "/settings?verified=1");
      await sendEmail({
        to: user.email,
        subject: "Verify your KaratRust email",
        text: `Open this link to verify your email:\n\n${verificationUrl.toString()}`,
      });
    },
    sendOnSignUp: true,
  },
  socialProviders,
  user: {
    deleteUser: {
      enabled: true,
    },
    additionalFields: {
      role: {
        type: "string",
        required: false,
        defaultValue: "STUDENT",
        input: false,
      },
      totalXp: {
        type: "number",
        required: false,
        defaultValue: 0,
        input: false,
      },
      currentStreak: {
        type: "number",
        required: false,
        defaultValue: 0,
        input: false,
      },
    },
  },
  plugins: [nextCookies()],
});
