"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Flame, LogIn, LogOut, Shield, Sparkles, UserRound } from "lucide-react";

import { SiteMobileNavigation } from "@/components/layout/site-mobile-navigation";
import { Button } from "@/components/ui/button";
import { isPublicSiteRoute } from "@/components/layout/primary-nav-items";
import type { UserHeaderStats } from "@/features/progress/queries/get-user-header-stats";
import { logout } from "@/features/auth/actions/logout";

type SiteHeaderUser = {
  name: string;
  role: string;
};

export function SiteHeaderActions({
  user,
  stats,
}: {
  user: SiteHeaderUser | null;
  stats: UserHeaderStats | null;
}) {
  const isPublicRoute = isPublicSiteRoute(usePathname());
  const isAdmin = user?.role === "ADMIN";

  return (
    <div className="flex items-center gap-1.5">
      {user && stats && !isPublicRoute ? (
        <>
          <Link
            href="/profile"
            className="hidden items-center gap-3 rounded-full border border-border bg-surface px-3 py-1.5 text-xs font-semibold text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:flex"
            aria-label={`${stats.totalXp} XP, ${stats.currentStreak} day streak, open profile`}
          >
            <span className="inline-flex items-center gap-1 text-brand">
              <Sparkles className="size-3.5" aria-hidden="true" />
              {stats.totalXp} XP
            </span>
            <span className="inline-flex items-center gap-1 text-warning">
              <Flame className="size-3.5" aria-hidden="true" />
              {stats.currentStreak}
            </span>
          </Link>

          <Link
            href="/profile"
            className="hidden items-center gap-2 rounded-lg px-2 py-1.5 text-sm font-medium text-foreground hover:bg-surface-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring md:flex"
          >
            <UserRound className="size-4" aria-hidden="true" />
            <span className="max-w-32 truncate">{user.name}</span>
          </Link>

          {isAdmin ? (
            <Button asChild variant="ghost" size="icon" className="hidden md:inline-flex">
              <Link href="/admin/courses" aria-label="Admin studio" title="Admin studio">
                <Shield aria-hidden="true" />
              </Link>
            </Button>
          ) : null}

          <form action={logout} className="hidden md:block">
            <Button type="submit" variant="ghost" size="icon" aria-label="Sign out" title="Sign out">
              <LogOut aria-hidden="true" />
            </Button>
          </form>
        </>
      ) : user ? (
        <>
          <span className="hidden text-sm text-muted-foreground sm:inline">
            {user.name}
          </span>
          <Button asChild size="sm">
            <Link href="/learn">Continue learning</Link>
          </Button>
        </>
      ) : (
        <>
          <Button asChild variant="ghost" size="sm" className="hidden sm:inline-flex">
            <Link href="/login">
              <LogIn aria-hidden="true" />
              Sign in
            </Link>
          </Button>
          <Button asChild size="sm">
            <Link href="/register">Start learning</Link>
          </Button>
        </>
      )}

      <SiteMobileNavigation user={user} />
    </div>
  );
}
