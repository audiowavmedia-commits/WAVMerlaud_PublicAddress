/**
 * Publicly crawlable routes for /sitemap.xml, derived from the page registry
 * (src/lib/page-seo.ts) and the published blog posts, so the sitemap, page
 * metadata and Markdown pages can never disagree. Non-indexable pages
 * (privacy, terms) are excluded.
 */
import { pages } from './page-seo';
import { getBlogPosts } from './blog';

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
  ...pages
    .filter((p) => p.indexable)
    .map((p): SeoRoute => ({
      path: p.path,
      lastmod: p.dateModified,
      changefreq: p.path === '/' || p.path === '/blog' ? 'weekly' : 'monthly',
      priority: p.priority ?? 0.5,
    })),
  ...getBlogPosts().map((post): SeoRoute => ({
    path: `/blog/${post.slug}`,
    lastmod: (post.updatedAt ?? post.publishedAt).slice(0, 10),
    changefreq: 'monthly',
    priority: 0.7,
  })),
];
