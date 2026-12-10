import { headers } from "next/headers";

import { PublicFooter } from "@/components/layout/public-footer";
import { PublicHeader } from "@/components/layout/public-header";
import { SkipLink } from "@/components/layout/skip-link";
import { auth } from "@/lib/auth";

export const instant = false;

export default async function PublicLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const session = await auth.api.getSession({ headers: await headers() });

  return (
    <div className="flex min-h-dvh flex-col bg-background">
      <SkipLink />
      <PublicHeader
        isAuthed={Boolean(session)}
        name={session?.user.name}
      />
      <main id="main-content" className="flex-1">
        {children}
      </main>
      <PublicFooter isAuthed={Boolean(session)} />
    </div>
  );
}
