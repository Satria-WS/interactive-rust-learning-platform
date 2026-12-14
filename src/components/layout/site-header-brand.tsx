"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { isPublicSiteRoute } from "@/components/layout/primary-nav-items";
import { cn } from "@/lib/utils";

export function SiteHeaderBrand() {
  const isPublicRoute = isPublicSiteRoute(usePathname());

  return (
    <Link
      href={isPublicRoute ? "/" : "/learn"}
      className="flex items-center gap-2 rounded-md font-black tracking-tight text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      <span className="flex size-8 items-center justify-center rounded-lg bg-brand text-sm text-brand-foreground">
        KR
      </span>
      <span className={cn(!isPublicRoute && "hidden sm:inline")}>KaratRust</span>
    </Link>
  );
}
