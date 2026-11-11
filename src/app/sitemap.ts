import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

// Bump this when the page content meaningfully changes.
const LAST_MODIFIED = "2026-07-20";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SITE_URL,
      lastModified: LAST_MODIFIED,
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${SITE_URL}/curriculo`,
      lastModified: "2026-11-10",
      changeFrequency: "monthly",
      priority: 0.8,
    },
  ];
}
