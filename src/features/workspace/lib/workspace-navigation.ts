/**
 * Destination for the coding workspace's Back-to-course link.
 *
 * Returns undefined in admin preview (the course may not be published and
 * have no public course detail page) or when the course slug is unavailable,
 * so the header omits the link instead of constructing an invalid route.
 */
export function getCodingBackHref(
  courseSlug: string | undefined,
  previewMode: boolean,
): string | undefined {
  if (previewMode || !courseSlug) return undefined;
  return `/courses/${courseSlug}`;
}