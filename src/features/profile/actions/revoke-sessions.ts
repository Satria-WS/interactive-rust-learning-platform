"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";

import { auth } from "@/lib/auth";
import type { ActionResponse } from "@/types/action-response";

export async function revokeOtherSessions(): Promise<ActionResponse> {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) redirect("/login");

  try {
    await auth.api.revokeOtherSessions({ headers: await headers() });
  } catch (error) {
    console.error("Could not revoke sessions.", error);
    return { success: false, message: "Could not sign out other sessions." };
  }

  return { success: true, message: "Other sessions signed out." };
}
