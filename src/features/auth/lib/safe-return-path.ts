/**
 * Only allow same-origin, absolute paths as a post-login destination.
 * Rejects protocol-relative URLs (`//evil`), backslashes, and other origins.
 */
export function getSafeReturnPath(value: unknown, fallback = "/learn"): string {
  if (typeof value !== "string") return fallback;

  const trimmed = value.trim();
  if (
    !trimmed.startsWith("/") ||
    trimmed.startsWith("//") ||
    trimmed.includes("\\")
  ) {
    return fallback;
  }

  try {
    const url = new URL(trimmed, "http://localhost");
    if (url.origin !== "http://localhost") return fallback;
    return `${url.pathname}${url.search}${url.hash}`;
  } catch {
    return fallback;
  }
}
