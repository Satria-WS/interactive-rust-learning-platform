"use server";

import { headers } from "next/headers";

import { auth } from "@/lib/auth";
import { requireCurrentSession } from "@/lib/get-current-session";
import type { ActionResponse } from "@/types/action-response";

export async function revokeOtherSessions(): Promise<ActionResponse> {
  await requireCurrentSession();

  try {
    await auth.api.revokeOtherSessions({ headers: await headers() });
  } catch (error) {
    console.error("Could not revoke sessions.", error);
    return { success: false, message: "Could not sign out other sessions." };
  }

  return { success: true, message: "Other sessions signed out." };
}
