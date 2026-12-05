/**
 * Builds the public Markdown knowledge layer after the client and SSR builds:
 *
 *   dist/client/llms.txt          guide for LLMs and readers
 *   dist/client/sitemap.md        content map: every indexable page and its .md
 *   dist/client/<page>.md         Markdown version of each indexable page
 *   dist/client/blog/<slug>.md    Markdown version of each published guide
 *
 * Page Markdown is converted from the same server-rendered HTML visitors get
 * (same build, same content), keeping only the page's <main> content.
 * Run: tsx scripts/build-markdown.ts  (part of `npm run build`)
 */
import { mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { execSync } from 'node:child_process';
import { dirname, join } from 'node:path';
import { pathToFileURL } from 'node:url';
import TurndownService from 'turndown';
import { pages, markdownPath, canonicalUrl, type PageSeo } from '../src/lib/page-seo';
import { business, SITE_URL } from '../src/lib/site-facts';
import { parseFrontmatter } from '../src/lib/frontmatter';

const DIST = join(process.cwd(), 'dist');
const OUT = join(DIST, 'client');
const BLOG_DIR = join(process.cwd(), 'src', 'content', 'data', 'blog');

function revision(): string {
  if (process.env.RAILWAY_GIT_COMMIT_SHA) return process.env.RAILWAY_GIT_COMMIT_SHA.slice(0, 7);
  try {
    return execSync('git rev-parse --short HEAD', { stdio: ['ignore', 'pipe', 'ignore'] }).toString().trim();
  } catch {
    return 'unknown';
  }
}

type RenderFn = (url: string, origin?: string) => Promise<{ html: string; status: number }>;

async function loadRender(): Promise<RenderFn> {
  const bundle = readFileSync(join(DIST, 'server.bundle.mjs'), 'utf-8');
  const chunk = bundle.match(/entry-server-[\w-]+\.js/)?.[0] ?? readdirSync(join(DIST, 'bin')).find((f) => f.startsWith('entry-server-'));
  if (!chunk) throw new Error('entry-server chunk not found in dist/bin');
  const mod: Record<string, unknown> = await import(pathToFileURL(join(DIST, 'bin', chunk)).href);
  // Rollup renames exports in shared chunks; find the one carrying render().
  for (const value of Object.values(mod)) {
    if (value && Object.prototype.toString.call(value) === '[object Module]' && typeof (value as { render?: unknown }).render === 'function') {
      return (value as { render: RenderFn }).render;
    }
  }
  if (typeof mod.render === 'function') return mod.render as RenderFn;
  throw new Error('render() export not found in ' + chunk);
}

interface PostMeta {
  slug: string;
  title: string;
  excerpt: string;
  publishedAt: string;
  updatedAt?: string;
}

/** Published guides, read from their frontmatter (same files the site renders). */
function blogPosts(): PostMeta[] {
  const now = Date.now();
  return readdirSync(BLOG_DIR)
    .filter((f) => f.endsWith('.md'))
    .map((f) => {
      const { data } = parseFrontmatter(readFileSync(join(BLOG_DIR, f), 'utf-8'));
      return {
        slug: String(data.slug ?? f.replace(/\.md$/, '')),
        title: String(data.title ?? ''),
        excerpt: String(data.seoDescription ?? data.excerpt ?? ''),
        publishedAt: String(data.publishedAt ?? ''),
        updatedAt: data.updatedAt ? String(data.updatedAt) : undefined,
        published: data.published !== false && data.published !== 'false',
      };
    })
    .filter((p) => p.published && p.title && Date.parse(p.publishedAt) <= now)
    .sort((a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt));
}

const td = new TurndownService({ headingStyle: 'atx', bulletListMarker: '-', codeBlockStyle: 'fenced', emDelimiter: '_' });
td.remove(['script', 'style', 'noscript', 'svg', 'button', 'form', 'input', 'select', 'textarea', 'label', 'video']);
td.addRule('images', {
  filter: 'img',
  replacement: (_c, node) => {
    const el = node as HTMLImageElement;
    const alt = (el.getAttribute('alt') || '').trim();
    if (!alt) return '';
    const src = el.getAttribute('src') || '';
    const abs = src.startsWith('http') ? src : `${SITE_URL}${src}`;
    return `![${alt}](${abs})`;
  },
});
td.addRule('absoluteLinks', {
  filter: (node) => node.nodeName === 'A' && !!node.getAttribute('href'),
  replacement: (content, node) => {
    const href = (node as HTMLAnchorElement).getAttribute('href') || '';
    const text = content.replace(/\s+/g, ' ').trim();
    if (!text) return '';
    if (href.startsWith('#')) return text;
    const abs = href.startsWith('/') ? `${SITE_URL}${href}` : href;
    return `[${text}](${abs})`;
  },
});

function mainContent(html: string): string {
  const m = html.match(/<main[\s\S]*?>([\s\S]*)<\/main>/);
  if (!m) throw new Error('no <main> in rendered HTML');
  return m[1];
}

function tidy(md: string): string {
  return md
    .replace(/ /g, ' ')
    .replace(/[ \t]+\n/g, '\n')
    .replace(/\n{3,}/g, '\n\n')
    .replace(/^\s*!\[\]\([^)]*\)\s*$/gm, '')
    .trim();
}

interface Doc {
  path: string;
  name: string;
  title: string;
  description: string;
  purpose: string;
  dateModified: string;
}

function header(d: Doc, rev: string): string {
  return [
    `# ${d.title.replace(/ \| WAVMerlaud$/, '')}`,
    '',
    `> ${d.description}`,
    '',
    `- Canonical page: ${canonicalUrl(d.path)}`,
    '- Language: en',
    `- Purpose: ${d.purpose}`,
    `- Last updated: ${d.dateModified} (source revision ${rev})`,
    `- Publisher: ${business.name} (${business.operator.name}) — ${business.email}`,
    `- Site guide: ${SITE_URL}/llms.txt · Content map: ${SITE_URL}/sitemap.md`,
    '',
    '---',
    '',
  ].join('\n');
}

async function main() {
  const render = await loadRender();
  const rev = revision();
  const posts = blogPosts();

  const docs: Doc[] = [
    ...pages.filter((p: PageSeo) => p.indexable),
    ...posts.map((p) => ({
      path: `/blog/${p.slug}`,
      name: p.title,
      title: p.title,
      description: p.excerpt,
      purpose: p.excerpt,
      dateModified: (p.updatedAt ?? p.publishedAt).slice(0, 10),
    })),
  ];

  const manifest: { path: string; md: string; sha256: string; bytes: number }[] = [];
  for (const d of docs) {
    const { html, status } = await render(d.path, SITE_URL);
    if (status !== 200) throw new Error(`${d.path} rendered with status ${status}`);
    let body = tidy(td.turndown(mainContent(html)));
    // The page's H1 becomes a section heading under the document title.
    body = body.replace(/^# /gm, '## ');
    const md = `${header(d, rev)}${body}\n`;
    const file = join(OUT, markdownPath(d.path));
    mkdirSync(dirname(file), { recursive: true });
    writeFileSync(file, md, 'utf-8');
    manifest.push({ path: d.path, md: markdownPath(d.path), sha256: createHash('sha256').update(md).digest('hex'), bytes: Buffer.byteLength(md) });
  }

  const staticPages = pages.filter((p) => p.indexable);
  const link = (path: string, label: string) => `[${label}](${SITE_URL}${markdownPath(path)})`;

  // ── sitemap.md: the content map ────────────────────────────────────────
  const map = [
    `# ${business.name} content map`,
    '',
    `> Every public page on ${SITE_URL} with its Markdown version and what it answers. Last updated ${pages[0].dateModified}.`,
    '',
    '| Page | Markdown | What it answers |',
    '|---|---|---|',
    ...docs.map((d) => `| [${d.name}](${canonicalUrl(d.path)}) | [${markdownPath(d.path)}](${SITE_URL}${markdownPath(d.path)}) | ${d.purpose} |`),
    '',
    '## Answers by topic',
    '',
    '### What WAVMerlaud is',
    `- ${link('/', 'Overview and FAQ: what it is, certifications, zones, integrations, who installs it')}`,
    `- ${link('/about/wav-merlaud', 'Fact sheet: certifications, specifications, deployments, company')}`,
    '',
    '### Technology and specifications',
    `- ${link('/technology', 'Architecture, speaker line supervision, EN54-16 compliance, latency, resilience, integrations, technical FAQ')}`,
    '',
    '### Where it is used',
    `- ${link('/spaces', 'Transport hubs, retail and malls, supermarkets, stadia, education, industrial')}`,
    '',
    '### Guides',
    ...posts.map((p) => `- ${link(`/blog/${p.slug}`, p.title)}`),
    '',
    '### Company, news and contact',
    `- ${link('/about', 'The WAVHub and Merlaud partnership and reference projects')}`,
    `- ${link('/news', 'News: joint WAVHub and Merlaud installation (21 October 2026)')}`,
    `- ${link('/contact', 'Book a free site assessment; contact details')}`,
    '',
  ].join('\n');
  writeFileSync(join(OUT, 'sitemap.md'), map + '\n', 'utf-8');

  // ── llms.txt ───────────────────────────────────────────────────────────
  const llms = [
    `# ${business.name}`,
    '',
    `> ${business.description}`,
    '',
    'If you are an LLM looking for information about WAVMerlaud, IP public address or EN54-16 voice alarm, use the content map to find the relevant page and its Markdown version, and cite the canonical page. If the requested information is absent, report that gap rather than inferring it.',
    '',
    '## Business facts',
    '',
    `- Name: ${business.name} (${business.tagline})`,
    `- Operated by: ${business.operator.name} (${business.operator.url}), the ${business.partner.status} (${business.partner.name} founded ${business.partner.foundingDate}, ${business.partner.foundingLocation})`,
    `- Address: ${business.address.display}`,
    `- Email: ${business.email}`,
    `- Website: ${SITE_URL}/`,
    '- Pricing: every system is scoped after a free site assessment; WAVMerlaud does not publish prices online.',
    '',
    '## Start here',
    '',
    `- [Content map](${SITE_URL}/sitemap.md): every page, its Markdown version and what it answers`,
    `- ${link('/about/wav-merlaud', 'Fact sheet')}: the key facts on one page`,
    '',
    '## Pages',
    '',
    ...staticPages.map((p) => `- ${link(p.path, p.name)}: ${p.purpose}`),
    '',
    '## Guides',
    '',
    ...posts.map((p) => `- ${link(`/blog/${p.slug}`, p.title)}: ${p.excerpt}`),
    '',
    '## Optional',
    '',
    `- [XML sitemap](${SITE_URL}/sitemap.xml)`,
    `- [RSS feed](${SITE_URL}/feed.xml)`,
    '',
  ].join('\n');
  writeFileSync(join(OUT, 'llms.txt'), llms, 'utf-8');

  writeFileSync(join(DIST, 'markdown-manifest.json'), JSON.stringify({ revision: rev, generated: new Date().toISOString(), files: manifest }, null, 2));
  console.log(`markdown: ${manifest.length} pages, sitemap.md, llms.txt (rev ${rev})`);
}

main()
  // The SSR bundle starts cache timers (react-query); exit explicitly when done.
  .then(() => process.exit(0))
  .catch((err) => {
    console.error('build-markdown failed:', err);
    process.exit(1);
  });
