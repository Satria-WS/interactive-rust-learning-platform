import { cache } from "react";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

import { auth } from "@/lib/auth";

export const getCurrentSession = cache(async () =>
  auth.api.getSession({ headers: await headers() }),
);

/** Returns the cached request session or redirects unauthenticated callers. */
export async function requireCurrentSession() {
  const session = await getCurrentSession();
  if (!session) redirect("/login");
  return session;
}
