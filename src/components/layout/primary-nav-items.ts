export const PRIMARY_NAV_ITEMS = [
  { href: "/learn", label: "Learn" },
  { href: "/courses", label: "Courses" },
  { href: "/paths", label: "Paths" },
  { href: "/cheatsheet", label: "Cheatsheet" },
  { href: "/syllabus", label: "Syllabus" },
  { href: "/glossary", label: "Glossary" },
] as const;

/**
 * Shared active-route predicate for the primary navigation: the route is
 * active when the pathname is the href itself or a subpath of it. Pure and
 * hook-free; navigation client components call this with `usePathname()`.
 */
export function isActiveRoute(pathname: string, href: string): boolean {
  return pathname === href || pathname.startsWith(`${href}/`);
}

const PUBLIC_SITE_ROUTES = ["/cheatsheet", "/syllabus", "/glossary"] as const;

export function isPublicSiteRoute(pathname: string): boolean {
  return (
    pathname === "/" ||
    PUBLIC_SITE_ROUTES.some(
      (route) => pathname === route || pathname.startsWith(`${route}/`),
    )
  );
}
