import { Suspense } from "react";

import { io } from "next/cache";

import { PublicFooter } from "@/components/layout/public-footer";
import { getCurrentSession } from "@/lib/get-current-session";

export const instant = false;

// The session read runs at request time (Better Auth reads the clock while
// validating), so it stays behind `io()` + Suspense to keep the page shell
// prerendered and only stream the footer's authed state.
async function AuthedPublicFooter() {
  await io();

  const session = await getCurrentSession();
  return <PublicFooter isAuthed={Boolean(session)} />;
}

export default function PublicLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <>
      <main id="main-content" className="flex-1">
        {children}
      </main>
      <Suspense fallback={<PublicFooter isAuthed={false} />}>
        <AuthedPublicFooter />
      </Suspense>
    </>
  );
}