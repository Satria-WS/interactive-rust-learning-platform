"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BookOpen, LogOut, Menu, Settings, Shield, UserRound } from "lucide-react";
import IconButton from "@mui/material/IconButton";

import { Button } from "@/components/ui/button";
import { Sheet } from "@/components/ui/sheet";
import {
  isActiveRoute,
  isPublicSiteRoute,
  PRIMARY_NAV_ITEMS,
} from "@/components/layout/primary-nav-items";
import type { LogoutAction } from "@/types/auth";
import { cn } from "@/lib/utils";

type SiteHeaderUser = {
  name: string;
  role: string;
};

export function SiteMobileNavigation({
  user,
  logoutAction,
}: {
  user: SiteHeaderUser | null;
  logoutAction: LogoutAction;
}) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const isAdmin = user?.role === "ADMIN";
  const isPublicRoute = isPublicSiteRoute(pathname);
  const isLandingRoute = pathname === "/";

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <>
      <IconButton
        type="button"
        aria-label={isPublicRoute && !user ? "Open menu" : "Open main menu"}
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen(true)}
        sx={{ display: { xs: "inline-flex", lg: "none" } }}
      >
        <Menu aria-hidden="true" />
      </IconButton>

      <Sheet
        open={menuOpen}
        onOpenChange={setMenuOpen}
        title="Menu"
        side="right"
        description="Navigate KaratRust"
      >
        <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
          {PRIMARY_NAV_ITEMS.map((item) => {
            const active = isActiveRoute(pathname, item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={closeMenu}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "flex items-center gap-2 rounded-lg px-3 py-2.5 text-sm font-medium",
                  active
                    ? "bg-brand-soft text-brand"
                    : "text-foreground hover:bg-surface-muted",
                )}
              >
                <BookOpen className="size-4" aria-hidden="true" />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="mt-4 border-t border-border pt-4">
          {user && !isLandingRoute ? (
            <>
              <Link
                href="/profile"
                onClick={closeMenu}
                className="flex items-center gap-2 rounded-lg px-3 py-2.5 text-sm font-medium text-foreground hover:bg-surface-muted"
              >
                <UserRound className="size-4" aria-hidden="true" />
                {user.name}
              </Link>
              <Link
                href="/settings"
                onClick={closeMenu}
                className="flex items-center gap-2 rounded-lg px-3 py-2.5 text-sm font-medium text-foreground hover:bg-surface-muted"
              >
                <Settings className="size-4" aria-hidden="true" />
                Settings
              </Link>
              {isAdmin ? (
                <Link
                  href="/admin/courses"
                  onClick={closeMenu}
                  className="flex items-center gap-2 rounded-lg px-3 py-2.5 text-sm font-medium text-foreground hover:bg-surface-muted"
                >
                  <Shield className="size-4" aria-hidden="true" />
                  Admin studio
                </Link>
              ) : null}
              <form action={logoutAction} className="mt-2">
                <Button type="submit" variant="outline" className="w-full justify-start">
                  <LogOut aria-hidden="true" />
                  Sign out
                </Button>
              </form>
            </>
          ) : user ? (
            <Button asChild className="w-full">
              <Link href="/learn" onClick={closeMenu}>
                Continue learning
              </Link>
            </Button>
          ) : (
            <div className="flex flex-col gap-2">
              <Button asChild className="w-full">
                <Link href="/register" onClick={closeMenu}>
                  Start learning
                </Link>
              </Button>
              <Button asChild variant="outline" className="w-full">
                <Link href="/login" onClick={closeMenu}>
                  Sign in
                </Link>
              </Button>
            </div>
          )}
        </div>
      </Sheet>
    </>
  );
}
