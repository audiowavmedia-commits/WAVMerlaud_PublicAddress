/**
 * RSS Feed Handler
 *
 * Generates W3C-valid RSS 2.0 XML from blog post data sourced through the
 * virtual:content module (the same path used by blog.ts). This avoids the
 * direct .md import that the airo-content plugin forbids at build time.
 */

import type { Request, RequestHandler, Response } from "express";

const FEED_TITLE: string = "WAVMerlaud — IP PA Insights";
const FEED_DESCRIPTION: string = "Technical guides, compliance deep-dives, and engineering perspectives on IP public address systems for transport, education, and critical infrastructure.";
const FEED_LANGUAGE: string = "en";
const MAX_ITEMS: number = 100;

interface BlogPostEntry {
  slug?: string;
  title?: string;
  excerpt?: string;
  publishedAt?: string;
  published?: boolean;
  status?: string;
}

type ContentShape = { data?: { blog?: BlogPostEntry[] }; blog?: BlogPostEntry[] };

// Loaded lazily at request time to avoid pulling virtual:content into the SSR
// module graph at startup (which causes a react-router default-export error via
// the Vite SSR compat layer).
async function getAllPosts(): Promise<BlogPostEntry[]> {
  const content = await import("virtual:content") as ContentShape;
  return content.data?.blog ?? content.blog ?? [];
}

export interface PostMeta {
  title: string;
  excerpt: string;
  slug: string;
  publishedAt: string;
}

const XML_ESCAPE_MAP: Record<string, string> = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&apos;",
};

function escapeXml(s: string): string {
  // eslint-disable-next-line security/detect-object-injection
  return s.replace(/[&<>"']/g, (c: string): string => XML_ESCAPE_MAP[c]!);
}

function siteOrigin(req: Request): string {
  const env: string | undefined = process.env.PUBLIC_URL || process.env.SITE_URL;
  if (env) return env.replace(/\/+$/, "");
  return `${req.protocol}://${req.hostname}`;
}

async function loadPosts(): Promise<PostMeta[]> {
  const now = new Date();
  const allPosts = await getAllPosts();

  const posts: PostMeta[] = allPosts
    .filter((p) => {
      if (!p.published) return false;
      if (!p.publishedAt) return false;
      const d = new Date(p.publishedAt);
      if (Number.isNaN(d.getTime())) return false;
      if (d > now) return false;
      return true;
    })
    .map((p) => ({
      title: String(p.title ?? ""),
      excerpt: String(p.excerpt ?? ""),
      slug: String(p.slug ?? ""),
      publishedAt: String(p.publishedAt ?? ""),
    }));

  posts.sort(
    (a, b) =>
      new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
  );

  return posts.slice(0, MAX_ITEMS);
}

function buildFeedXml(
  posts: PostMeta[],
  origin: string,
  feedTitle: string,
  feedDescription: string
): string {
  const lastBuildDate: string =
    posts.length > 0
      ? new Date(posts[0].publishedAt).toUTCString()
      : new Date().toUTCString();

  const items: string = posts
    .map((post: PostMeta): string => {
      const link: string = `${origin}/blog/${post.slug}`;
      return [
        "    <item>",
        `      <title>${escapeXml(post.title)}</title>`,
        `      <link>${escapeXml(link)}</link>`,
        `      <description>${escapeXml(post.excerpt)}</description>`,
        `      <pubDate>${new Date(post.publishedAt).toUTCString()}</pubDate>`,
        `      <guid isPermaLink="true">${escapeXml(link)}</guid>`,
        "    </item>",
      ].join("\n");
    })
    .join("\n");

  const selfLink: string = `${origin}/feed.xml`;

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">',
    "  <channel>",
    `    <title>${escapeXml(feedTitle)}</title>`,
    `    <link>${escapeXml(origin)}</link>`,
    `    <description>${escapeXml(feedDescription)}</description>`,
    `    <language>${FEED_LANGUAGE}</language>`,
    `    <lastBuildDate>${lastBuildDate}</lastBuildDate>`,
    `    <atom:link href="${escapeXml(selfLink)}" rel="self" type="application/rss+xml"/>`,
    items,
    "  </channel>",
    "</rss>",
    "",
  ].join("\n");
}

/**
 * Create an RSS handler. Reads posts from virtual:content lazily at request time.
 */
export function createRssHandler(): RequestHandler {
  return (req: Request, res: Response): void => {
    const origin: string = siteOrigin(req);
    loadPosts()
      .then((posts) => {
        const xml: string = buildFeedXml(posts, origin, FEED_TITLE, FEED_DESCRIPTION);
        res
          .set("Content-Type", "application/rss+xml; charset=utf-8")
          .set("Cache-Control", "public, max-age=3600")
          .send(xml);
      })
      .catch((err: unknown) => {
        console.error("rss.feed.failed", {
          url: req.originalUrl,
          error: err instanceof Error ? err.stack : String(err),
        });
        res.status(500).set("Content-Type", "application/rss+xml; charset=utf-8").send(
          '<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>Error</title></channel></rss>'
        );
      });
  };
}

export const rssHandler: RequestHandler = createRssHandler();
