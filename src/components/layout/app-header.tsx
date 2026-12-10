"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BookOpen,
  Flame,
  LogOut,
  Menu,
  Settings,
  Shield,
  Sparkles,
  UserRound,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Sheet } from "@/components/ui/sheet";
import { logout } from "@/features/auth/actions/logout";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { href: "/learn", label: "Learn" },
  { href: "/courses", label: "Courses" },
  { href: "/paths", label: "Paths" },
  { href: "/cheatsheet", label: "Cheatsheet" },
  { href: "/glossary", label: "Glossary" },
];

function isActive(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function AppHeader({
  user,
  stats,
}: {
  user: { name: string; email: string; role: string };
  stats: { totalXp: number; currentStreak: number };
}) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const isAdmin = user.role === "ADMIN";

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-surface/95 backdrop-blur supports-[backdrop-filter]:bg-surface/80">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
        <div className="flex items-center gap-6">
          <Link
            href="/learn"
            className="flex items-center gap-2 rounded-md font-black tracking-tight text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <span className="flex size-8 items-center justify-center rounded-lg bg-brand text-sm text-brand-foreground">
              KR
            </span>
            <span className="hidden sm:inline">KaratRust</span>
          </Link>

          <nav aria-label="Main navigation" className="hidden items-center gap-1 lg:flex">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive(pathname, item.href) ? "page" : undefined}
                className={cn(
                  "rounded-lg px-3 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                  isActive(pathname, item.href)
                    ? "bg-brand-soft text-brand"
                    : "text-muted-foreground hover:bg-surface-muted hover:text-foreground",
                )}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="flex items-center gap-1.5">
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

          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="lg:hidden"
            aria-label="Open main menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(true)}
          >
            <Menu aria-hidden="true" />
          </Button>
        </div>
      </div>

      <Sheet
        open={menuOpen}
        onOpenChange={setMenuOpen}
        title="Menu"
        side="right"
        description="Navigate KaratRust"
      >
        <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              aria-current={isActive(pathname, item.href) ? "page" : undefined}
              className={cn(
                "flex items-center gap-2 rounded-lg px-3 py-2.5 text-sm font-medium",
                isActive(pathname, item.href)
                  ? "bg-brand-soft text-brand"
                  : "text-foreground hover:bg-surface-muted",
              )}
            >
              <BookOpen className="size-4" aria-hidden="true" />
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="mt-4 border-t border-border pt-4">
          <Link
            href="/profile"
            onClick={() => setMenuOpen(false)}
            className="flex items-center gap-2 rounded-lg px-3 py-2.5 text-sm font-medium text-foreground hover:bg-surface-muted"
          >
            <UserRound className="size-4" aria-hidden="true" />
            {user.name}
          </Link>
          <Link
            href="/settings"
            onClick={() => setMenuOpen(false)}
            className="flex items-center gap-2 rounded-lg px-3 py-2.5 text-sm font-medium text-foreground hover:bg-surface-muted"
          >
            <Settings className="size-4" aria-hidden="true" />
            Settings
          </Link>
          {isAdmin ? (
            <Link
              href="/admin/courses"
              onClick={() => setMenuOpen(false)}
              className="flex items-center gap-2 rounded-lg px-3 py-2.5 text-sm font-medium text-foreground hover:bg-surface-muted"
            >
              <Shield className="size-4" aria-hidden="true" />
              Admin studio
            </Link>
          ) : null}
          <form action={logout} className="mt-2">
            <Button type="submit" variant="outline" className="w-full justify-start">
              <LogOut aria-hidden="true" />
              Sign out
            </Button>
          </form>
        </div>
      </Sheet>
    </header>
  );
}
