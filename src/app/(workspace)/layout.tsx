import { headers } from "next/headers";
import { redirect } from "next/navigation";

import { SkipLink } from "@/components/layout/skip-link";
import { auth } from "@/lib/auth";

export const instant = false;

export default async function WorkspaceLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) redirect("/login");

  return (
    <div className="flex h-dvh flex-col overflow-hidden bg-background">
      <SkipLink />
      <main id="main-content" className="flex min-h-0 flex-1 flex-col">
        {children}
      </main>
    </div>
  );
}
