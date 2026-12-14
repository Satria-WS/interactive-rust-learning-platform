"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { isActiveRoute, PRIMARY_NAV_ITEMS } from "@/components/layout/primary-nav-items";
import { cn } from "@/lib/utils";

/**
 * Client island that owns the pathname-dependent desktop primary
 * navigation. Route changes update only this component, not the server
 * header shells that render it.
 */
export function PrimaryDesktopNavigation({ ariaLabel }: { ariaLabel: string }) {
  const pathname = usePathname();

  return (
    <nav aria-label={ariaLabel} className="hidden items-center gap-1 lg:flex">
      {PRIMARY_NAV_ITEMS.map((item) => {
        const active = isActiveRoute(pathname, item.href);
        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={active ? "page" : undefined}
            className={cn(
              "rounded-lg px-3 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
              active
                ? "bg-brand-soft text-brand"
                : "text-muted-foreground hover:bg-surface-muted hover:text-foreground",
            )}
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}