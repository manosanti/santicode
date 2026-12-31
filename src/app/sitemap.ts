import type { MetadataRoute } from "next";
import { PRIVACY_UPDATED_AT } from "@/content/privacy";
import { SITE_URL } from "@/lib/site";

// Bump this when the page content meaningfully changes.
const LAST_MODIFIED = "2026-12-31";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SITE_URL,
      lastModified: LAST_MODIFIED,
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${SITE_URL}/oferta`,
      lastModified: LAST_MODIFIED,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/privacidade`,
      lastModified: PRIVACY_UPDATED_AT,
      changeFrequency: "yearly",
      priority: 0.2,
    },
  ];
}
