import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/business";

// Last real content change for each page. Update when the page changes.
const PAGES: { path: string; updated: string; freq: "weekly" | "monthly"; priority: number }[] = [
  { path: "/", updated: "2026-12-06", freq: "weekly", priority: 1 },
  { path: "/shops", updated: "2026-12-06", freq: "weekly", priority: 0.9 },
  { path: "/visit", updated: "2026-12-06", freq: "monthly", priority: 0.9 },
  { path: "/eat-and-drink", updated: "2026-12-06", freq: "monthly", priority: 0.8 },
  { path: "/brudergarten", updated: "2026-12-06", freq: "weekly", priority: 0.8 },
  { path: "/events", updated: "2026-12-06", freq: "weekly", priority: 0.8 },
  { path: "/sell-at-sof-market", updated: "2026-12-06", freq: "monthly", priority: 0.6 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return PAGES.map((p) => ({
    url: `${SITE_URL}${p.path === "/" ? "/" : p.path}`,
    lastModified: new Date(p.updated),
    changeFrequency: p.freq,
    priority: p.priority,
  }));
}
