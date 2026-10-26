import { MetadataRoute } from "next";

/**
 * Next.js App Router sitemap generator.
 * Automatically served at /sitemap.xml with the correct
 * application/xml Content-Type header.
 *
 * IMPORTANT: lastModified must be a static date (not new Date()).
 * A dynamic date that changes on every request tells Google the
 * page is perpetually modified — a low-trust signal that suppresses
 * indexing. Update this date only when the page content actually changes.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://hazy.cosedevs.com";

  // ── Update this ONLY when page content meaningfully changes ──────────
  const HOMEPAGE_LAST_MODIFIED = "2026-10-26T00:00:00.000Z";
  // ─────────────────────────────────────────────────────────────────────

  return [
    {
      // Canonical homepage — highest crawl priority
      url: baseUrl,
      lastModified: HOMEPAGE_LAST_MODIFIED,
      changeFrequency: "monthly",
      priority: 1.0,
    },
    {
      // Projects section — deep-link for Googlebot discovery
      url: `${baseUrl}/#projects`,
      lastModified: HOMEPAGE_LAST_MODIFIED,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      // About section
      url: `${baseUrl}/#about`,
      lastModified: HOMEPAGE_LAST_MODIFIED,
      changeFrequency: "yearly",
      priority: 0.7,
    },
    {
      // Contact section
      url: `${baseUrl}/#contact`,
      lastModified: HOMEPAGE_LAST_MODIFIED,
      changeFrequency: "yearly",
      priority: 0.6,
    },
  ];
}
