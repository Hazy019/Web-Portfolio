import type { MetadataRoute } from "next";
import { PROJECTS } from "@/lib/projectsData";
import { SITE_URL } from "@/lib/site";

/**
 * Next.js App Router sitemap generator (/sitemap.xml).
 * Lists all 10 canonical URLs: homepage, /projects hub, and 8 project case studies.
 * Note: priority and changeFrequency are omitted because Google treats them as weak/ignored hints.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-12-29T00:00:00.000Z");

  return [
    {
      url: `${SITE_URL}/`,
      lastModified,
    },
    {
      url: `${SITE_URL}/projects`,
      lastModified,
    },
    ...PROJECTS.map((project) => ({
      url: `${SITE_URL}/projects/${project.id}`,
      lastModified,
    })),
  ];
}
