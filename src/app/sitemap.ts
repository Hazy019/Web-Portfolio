import type { MetadataRoute } from "next";
import { PROJECTS } from "@/lib/projectsData";

/**
 * Next.js App Router sitemap generator (/sitemap.xml).
 * Only lists real, canonical URLs (never #fragment URLs).
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://hazy.cosedevs.com";
  const lastModified = new Date("2026-10-26T00:00:00.000Z");

  return [
    {
      url: baseUrl,
      lastModified,
    },
    ...PROJECTS.map((project) => ({
      url: `${baseUrl}/projects/${project.id}`,
      lastModified,
    })),
  ];
}
