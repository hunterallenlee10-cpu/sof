import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/business";

// Crawling is always allowed, so crawlers can read each page's robots meta (noindex on previews, demo mode and
// *.vercel.app, which next.config.ts also sends as an X-Robots-Tag header). The sitemap is always listed.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
