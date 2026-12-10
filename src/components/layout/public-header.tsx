"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LogIn, Menu } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Sheet } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { href: "/syllabus", label: "Syllabus" },
  { href: "/cheatsheet", label: "Cheatsheet" },
  { href: "/glossary", label: "Glossary" },
];

export function PublicHeader({
  isAuthed,
  name,
}: {
  isAuthed: boolean;
  name?: string;
}) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-surface/95 backdrop-blur supports-[backdrop-filter]:bg-surface/80">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
        <Link
          href="/"
          className="flex items-center gap-2 rounded-md font-black tracking-tight text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <span className="flex size-8 items-center justify-center rounded-lg bg-brand text-sm text-brand-foreground">
            KR
          </span>
          KaratRust
        </Link>

        <nav aria-label="Public navigation" className="hidden items-center gap-1 md:flex">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={pathname === item.href ? "page" : undefined}
              className={cn(
                "rounded-lg px-3 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                pathname === item.href
                  ? "bg-brand-soft text-brand"
                  : "text-muted-foreground hover:bg-surface-muted hover:text-foreground",
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          {isAuthed ? (
            <>
              <span className="hidden text-sm text-muted-foreground sm:inline">
                {name}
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
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="md:hidden"
            aria-label="Open menu"
            aria-expanded={open}
            onClick={() => setOpen(true)}
          >
            <Menu aria-hidden="true" />
          </Button>
        </div>
      </div>

      <Sheet
        open={open}
        onOpenChange={setOpen}
        title="Menu"
        side="right"
        description="KaratRust navigation"
      >
        <nav aria-label="Mobile public navigation" className="flex flex-col gap-1">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              aria-current={pathname === item.href ? "page" : undefined}
              className={cn(
                "rounded-lg px-3 py-2.5 text-sm font-medium",
                pathname === item.href
                  ? "bg-brand-soft text-brand"
                  : "text-foreground hover:bg-surface-muted",
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="mt-4 border-t border-border pt-4">
          {isAuthed ? (
            <Button asChild className="w-full">
              <Link href="/learn" onClick={() => setOpen(false)}>
                Continue learning
              </Link>
            </Button>
          ) : (
            <div className="flex flex-col gap-2">
              <Button asChild className="w-full">
                <Link href="/register" onClick={() => setOpen(false)}>
                  Start learning
                </Link>
              </Button>
              <Button asChild variant="outline" className="w-full">
                <Link href="/login" onClick={() => setOpen(false)}>
                  Sign in
                </Link>
              </Button>
            </div>
          )}
        </div>
      </Sheet>
    </header>
  );
}
