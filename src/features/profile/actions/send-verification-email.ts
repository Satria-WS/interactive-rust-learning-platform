"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";

import { auth } from "@/lib/auth";
import type { ActionResponse } from "@/types/action-response";

export async function sendVerificationEmail(): Promise<ActionResponse> {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) redirect("/login");

  try {
    await auth.api.sendVerificationEmail({
      body: {
        email: session.user.email,
        callbackURL: "/settings",
      },
      headers: await headers(),
    });
  } catch (error) {
    console.error("Could not send verification email.", error);
    return {
      success: false,
      message: "Could not send the verification email.",
    };
  }

  return {
    success: true,
    message: "Verification email sent. Check your inbox.",
  };
}
