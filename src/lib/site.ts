const DEFAULT_SITE_URL = "https://hazy.cosedevs.com";

function normalizeSiteUrl(raw?: string): string {
  const trimmed = raw?.trim();
  if (!trimmed) return DEFAULT_SITE_URL;
  const withProtocol = /^https?:\/\//i.test(trimmed)
    ? trimmed
    : `https://${trimmed}`;
  return withProtocol.replace(/\/+$/, "");
}

/**
 * Canonical site origin, configured via NEXT_PUBLIC_SITE_URL.
 * Defaults to https://hazy.cosedevs.com when unset.
 */
export const SITE_URL = normalizeSiteUrl(process.env.NEXT_PUBLIC_SITE_URL);

/** Canonical hostname (e.g. "hazy.cosedevs.com" or "kyrellsantillan.dev"). */
export const SITE_HOST = new URL(SITE_URL).host;
