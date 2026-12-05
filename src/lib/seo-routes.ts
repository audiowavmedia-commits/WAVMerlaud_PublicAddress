/**
 * Auto-synced registry of publicly-crawlable routes. Consumed by the
 * /sitemap.xml handler in src/server/entry.ts.
 *
 * DO NOT add or remove paths by hand. Static paths are mirrored here from
 * src/routes.tsx automatically whenever that file is edited (any manual
 * path edit would be overwritten on the next routes.tsx change). For sync
 * to pick up a route, its `path` must be a literal string starting with "/";
 * template literals and identifier refs are skipped, and dynamic-param routes
 * like "/products/:id" are excluded. The legal pages "/privacy" and "/terms"
 * are never listed here.
 *
 * The only fields safe to hand-edit are the per-entry metadata below, after a
 * sync:
 * - `priority` (0.0–1.0): Home = 1.0, main sections = 0.8, deep pages = 0.5.
 * - `changefreq` and `lastmod`.
 */

export interface SeoRoute {
  path: string;
  changefreq?:
    | "always"
    | "hourly"
    | "daily"
    | "weekly"
    | "monthly"
    | "yearly"
    | "never";
  priority?: number;
  lastmod?: string;
}

export const seoRoutes: SeoRoute[] = [
  { path: "/news", changefreq: "monthly", priority: 0.9, lastmod: "2026-11-28" },
  { path: "/", changefreq: "weekly", priority: 1.0, lastmod: "2026-11-28" },
  { path: "/technology", changefreq: "monthly", priority: 0.9, lastmod: "2026-11-28" },
  { path: "/solutions", changefreq: "monthly", priority: 0.0 },
  { path: "/spaces", changefreq: "monthly", priority: 0.9, lastmod: "2026-11-28" },
  { path: "/about", changefreq: "monthly", priority: 0.8, lastmod: "2026-11-28" },
  { path: "/contact", changefreq: "monthly", priority: 0.8, lastmod: "2026-11-28" },
  { path: "/blog", changefreq: "weekly", priority: 0.8, lastmod: "2026-11-28" },
  { path: "/blog/ip-pa-systems-transport-hubs", changefreq: "monthly", priority: 0.8, lastmod: "2026-11-29" },
  { path: "/blog/en54-16-voice-alarm-compliance-guide", changefreq: "monthly", priority: 0.9, lastmod: "2026-11-29" },
  { path: "/blog/ip-public-address-vs-traditional-pa", changefreq: "monthly", priority: 0.9, lastmod: "2026-11-29" },
  { path: "/about/wav-merlaud", changefreq: "monthly", priority: 0.9, lastmod: "2026-11-28" },
  // Legal pages — noindex, excluded from sitemap (priority 0.0)
  { path: "/privacy", changefreq: "yearly", priority: 0.0, lastmod: "2026-11-28" },
  { path: "/terms", changefreq: "yearly", priority: 0.0, lastmod: "2026-11-28" },
];
