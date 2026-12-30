const FALLBACK_URL = "http://localhost:3000";

function parseBaseUrl(value: string | undefined): URL | null {
  const trimmed = value?.trim().replace(/^["']|["']$/g, "").trim();
  if (!trimmed) return null;

  let candidate = trimmed;
  if (!/^[a-z][a-z0-9+.-]*:\/\//i.test(candidate)) {
    const isLocal = /^(localhost|127\.0\.0\.1)(:\d+)?(\/|$)/i.test(candidate);
    candidate = `${isLocal ? "http" : "https"}://${candidate}`;
  }

  try {
    return new URL(candidate);
  } catch {
    return null;
  }
}

/**
 * Resolve the public base URL for metadata and Better Auth.
 * Tolerates quoted, whitespace-padded, or scheme-less env values so a
 * misconfigured deployment variable cannot crash the build or auth init.
 */
export function resolveBaseUrl(): URL {
  return (
    parseBaseUrl(process.env.BETTER_AUTH_URL) ??
    parseBaseUrl(process.env.VERCEL_URL) ??
    new URL(FALLBACK_URL)
  );
}
