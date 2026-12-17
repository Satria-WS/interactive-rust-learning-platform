import { Suspense } from "react";

import { io } from "next/cache";

import Box from "@mui/material/Box";
import Skeleton from "@mui/material/Skeleton";

import { SiteHeader } from "@/components/layout/site-header";
import { SkipLink } from "@/components/layout/skip-link";
import { logout } from "@/features/auth/actions/logout";
import { getUserHeaderStats } from "@/features/progress/queries/get-user-header-stats";
import { getCurrentSession } from "@/lib/get-current-session";

export const instant = false;

// The session read runs at request time (Better Auth reads the clock while
// validating), so it stays behind `io()` + Suspense to keep the shell
// prerendered and only stream the header.
async function SessionSiteHeader() {
  await io();

  const session = await getCurrentSession();
  const user = session
    ? {
        name: session.user.name,
        role: session.user.role ?? "STUDENT",
      }
    : null;
  const stats = session ? await getUserHeaderStats(session.user.id) : null;

  return <SiteHeader user={user} stats={stats} logoutAction={logout} />;
}

export default function SiteLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <Box
      sx={{
        display: "flex",
        minHeight: "100dvh",
        flexDirection: "column",
        backgroundColor: "background.default",
      }}
    >
      <SkipLink />
      <Suspense
        fallback={
          <Box
            aria-hidden="true"
            sx={{
              height: 64,
              borderBottom: 1,
              borderColor: "divider",
              backgroundColor: "background.default",
              display: "flex",
              alignItems: "center",
              width: "100%",
              maxWidth: 1152,
              mx: "auto",
              px: { xs: 2, sm: 3 },
              gap: 1.5,
            }}
          >
            <Skeleton animation="pulse" variant="rounded" sx={{ height: 20, width: 96 }} />
            <Skeleton animation="pulse" variant="rounded" sx={{ height: 12, width: 160 }} />
            <Skeleton animation="pulse" variant="rounded" sx={{ height: 24, width: 64, ml: "auto" }} />
          </Box>
        }
      >
        <SessionSiteHeader />
      </Suspense>
      {children}
    </Box>
  );
}