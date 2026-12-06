import express, { type Express, type NextFunction, type Request, type Response } from "express";
import { fileURLToPath } from "node:url";
import { dirname, extname, join } from "node:path";
import { readFileSync } from "node:fs";

// <api-imports>
import contact__formName__post from "./api/contact/[formName]/POST";
import health__get from "./api/health/GET";
// </api-imports>
import { seoRoutes } from "../lib/seo-routes";
import {
	loadAdSenseRuntimeConfig,
	resolveAdSenseTextFile,
	type AdSenseRuntimeConfig,
} from "./adsense-manifest";
import { loadIndexNowKey } from "./indexnow-key";
import { isSystemHost } from "./seo-host";
import { createMediaAssetsMiddleware } from "../../export-plugins/media-assets-plugin";
import { rssHandler } from "./rss";
import { crawlerLog } from "./lib/crawler-log";

export interface SsrRenderResult {
	html: string;
	head: string;
	status: number;
	redirect?: string;
}

export function registerAdSenseTextRoutes(app: Express, config: AdSenseRuntimeConfig): void {
	app.get("/ads.txt", (_req, res) => {
		const content = resolveAdSenseTextFile(config, "adsTxt");
		if (content === null) {
			res
				.status(404)
				.type("text/plain")
				.set("Cache-Control", "no-cache")
				.send("Not found\n");
			return;
		}
		res.type("text/plain").set("Cache-Control", "no-cache").send(content);
	});

	app.get("/app-ads.txt", (_req, res) => {
		const content = resolveAdSenseTextFile(config, "appAdsTxt");
		if (content === null) {
			res
				.status(404)
				.type("text/plain")
				.set("Cache-Control", "no-cache")
				.send("Not found\n");
			return;
		}
		res.type("text/plain").set("Cache-Control", "no-cache").send(content);
	});
}

export function renderSsrDocument(
	template: string,
	result: Pick<SsrRenderResult, "head" | "html">,
	adSenseConfig: Pick<AdSenseRuntimeConfig, "scriptHtml">,
): string {
	const head = [result.head, adSenseConfig.scriptHtml].filter(Boolean).join("\n");
	return template
		.replace("<!--app-head-->", () => head)
		.replace("<!--app-html-->", () => result.html);
}

function normalizeCommerceApiBaseUrlEnv() {
	if (process.env.GODADDY_API_BASE_URL) return;
	const hostOnly = process.env.VITE_GODADDY_API_HOST;
	if (!hostOnly) return;
	const normalizedHost = hostOnly.replace(/^https?:\/\//, "").trim();
	if (!normalizedHost) return;
	process.env.GODADDY_API_BASE_URL = `https://${normalizedHost}`;
}

normalizeCommerceApiBaseUrlEnv();

// IndexNow: tells Bing (and the engines that share its feed) which pages to
// re-read after each production deploy. The key is also served as a file at
// /<key>.txt (public/), which is how the engines confirm we own the site.
const INDEXNOW_KEY = "936d413d006ccfeb5abbfd843870b4aa";
async function notifyIndexNow(): Promise<void> {
	if (process.env.RAILWAY_ENVIRONMENT_NAME !== "production") return;
	const host = "wavmerlaud.com";
	try {
		const res = await fetch("https://api.indexnow.org/indexnow", {
			method: "POST",
			headers: { "Content-Type": "application/json; charset=utf-8" },
			body: JSON.stringify({
				host,
				key: INDEXNOW_KEY,
				keyLocation: `https://${host}/${INDEXNOW_KEY}.txt`,
				urlList: seoRoutes.map((r) => `https://${host}${r.path === "/" ? "/" : r.path}`),
			}),
			signal: AbortSignal.timeout(10_000),
		});
		console.log("indexnow.notified", { status: res.status, urls: seoRoutes.length });
	} catch (err) {
		console.error("indexnow.failed", { error: err instanceof Error ? err.message : String(err) });
	}
}

const app = express();
app.use(crawlerLog);

// Honour x-forwarded-* from the load balancer so req.protocol/req.hostname
// reflect the public-facing values. Express-maintained parsing respects the
// existing trust-proxy config; direct header reads would let a client spoof
// the sitemap origin in robots.txt.
app.set("trust proxy", true);

// One address per page: www.wavmerlaud.com forwards to wavmerlaud.com so
// search engines never see two copies of the site.
app.use((req, res, next) => {
	if (req.hostname === "www.wavmerlaud.com" && req.path !== "/api/health") {
		res.redirect(301, `https://wavmerlaud.com${req.originalUrl}`);
		return;
	}
	next();
});

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// <api-registrations>
app.post("/api/contact/:formName", contact__formName__post);
app.get("/api/health", health__get);
// </api-registrations>

// Error middleware must be registered AFTER the routes it protects; Express
// only passes errors to middleware defined later in the stack.
app.use("/api", (err: unknown, req: Request, res: Response, _next: NextFunction) => {
	// Always respond JSON on /api so clients parsing response.json() don't
	// receive Express's default HTML error page for non-Error throws.
	console.error("ssr.api.error", {
		url: req.url,
		error: err instanceof Error ? err.stack : String(err),
	});
	res.status(500).json({ error: "Internal server error" });
});

function baseUrl(req: Request): string {
	return `${req.protocol}://${req.hostname}`;
}

const XML_ESCAPE: Record<string, string> = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&apos;" };
function escapeXml(s: string): string {
	// eslint-disable-next-line security/detect-object-injection
	return s.replace(/[&<>"']/g, (c) => XML_ESCAPE[c]!);
}

// Serve /airo-assets/* images and videos (previously served by GoDaddy Airo)
// from airo-media.json and public/assets in the deployed app folder.
app.use("/airo-assets", (_req, res, next) => {
	res.set("Cache-Control", "public, max-age=86400");
	next();
});
app.use(createMediaAssetsMiddleware(() => process.cwd()));

// Permanent redirects for URLs that changed. /solutions was a duplicate of
// /spaces; /og-image.png was an SVG served under a .png name (social networks
// ignore SVG share images), replaced by a real JPEG.
const REDIRECTS: Record<string, string> = {
	"/solutions": "/spaces",
	"/og-image.png": "/og-image.jpg",
};
app.use((req, res, next) => {
	const target = REDIRECTS[req.path.replace(/\/+$/, "") || "/"];
	if (target && (req.method === "GET" || req.method === "HEAD")) {
		res.redirect(301, target);
		return;
	}
	next();
});

app.get("/robots.txt", (req, res) => {
	if (isSystemHost(req)) {
		res
			.type("text/plain")
			.set("Cache-Control", "public, max-age=60, must-revalidate").set("Vary", "Host")
			.send("User-agent: *\nDisallow: /\n");
		return;
	}
	const base = baseUrl(req);
	const body = [
		// Standard crawlers
		"User-agent: *",
		"Allow: /",
		"",
		// AI crawlers — explicitly welcomed for citation and indexing
		"# AI search and citation crawlers",
		"User-agent: GPTBot",
		"Allow: /",
		"",
		"User-agent: ChatGPT-User",
		"Allow: /",
		"",
		"User-agent: ClaudeBot",
		"Allow: /",
		"",
		"User-agent: Claude-Web",
		"Allow: /",
		"",
		"User-agent: PerplexityBot",
		"Allow: /",
		"",
		"User-agent: Googlebot-Extended",
		"Allow: /",
		"",
		"User-agent: Applebot-Extended",
		"Allow: /",
		"",
		"User-agent: cohere-ai",
		"Allow: /",
		"",
		"User-agent: anthropic-ai",
		"Allow: /",
		"",
		"User-agent: Omgilibot",
		"Allow: /",
		"",
		"User-agent: YouBot",
		"Allow: /",
		"",
		"User-agent: DeepSeekBot",
		"Allow: /",
		"",
		"User-agent: Meta-ExternalAgent",
		"Allow: /",
		"",
		"User-agent: Meta-ExternalFetcher",
		"Allow: /",
		"",
		"User-agent: CopilotBot",
		"Allow: /",
		"",
		"User-agent: OAI-SearchBot",
		"Allow: /",
		"",
		"User-agent: GeminiBot",
		"Allow: /",
		"",
		"User-agent: Google-Extended",
		"Allow: /",
		"",
		"User-agent: Diffbot",
		"Allow: /",
		"",
		"User-agent: Timpibot",
		"Allow: /",
		"",
		"User-agent: PetalBot",
		"Allow: /",
		"",
		"User-agent: Bytespider",
		"Allow: /",
		"",
		"User-agent: Amazonbot",
		"Allow: /",
		"",
		"User-agent: DuckDuckBot",
		"Allow: /",
		"",
		"User-agent: Bingbot",
		"Allow: /",
		"",
		"User-agent: Slurp",
		"Allow: /",
		"",
		"User-agent: YandexBot",
		"Allow: /",
		"",
		"User-agent: Baiduspider",
		"Allow: /",
		"",
		"User-agent: Googlebot",
		"Allow: /",
		"",
		"User-agent: Googlebot-Image",
		"Allow: /",
		"",
		"User-agent: BraveBot",
		"Allow: /",
		"",
		"User-agent: facebookexternalhit",
		"Allow: /",
		"",
		"User-agent: LinkedInBot",
		"Allow: /",
		"",
		`Sitemap: ${base}/sitemap.xml`,
		`# AI identity brief: ${base}/llms.txt`,
		`# Markdown content map: ${base}/sitemap.md`,
		`# AI permissions: ${base}/ai.txt`,
		"",
	].join("\n");
	res.type("text/plain").set("Cache-Control", "public, max-age=60, must-revalidate").set("Vary", "Host").send(body);
});

// Image entries for Google Image Search — keyed by route path
const sitemapImageEntries: Record<string, Array<{ loc: string; title: string; caption?: string }>> = {
	"/": [
		{ loc: "/airo-assets/images/pages/home/hero-pa-installation", title: "Professional IP public address speaker installation — WAVMerlaud Audio OS", caption: "WAVMerlaud IP PA system installed in a large commercial building" },
		{ loc: "/airo-assets/images/imported/image-1789703244925", title: "Singapore Changi Airport Terminal 3 — about 12,000 Merlaud loudspeakers", caption: "Changi Airport T3 — part of the Merlaud track record behind WAVMerlaud" },
	],
	"/technology": [
		{ loc: "/airo-assets/images/pages/home/control-room", title: "Merlaud Bridge — analogue to IP audio converter for legacy PA integration", caption: "WAVMerlaud hardware: Merlaud Bridge network device" },
		{ loc: "/airo-assets/images/pages/home/network-infrastructure", title: "IP network infrastructure for WAVMerlaud Audio OS deployment", caption: "WAVMerlaud runs on standard managed Ethernet — no dedicated cabling required" },
	],
	"/spaces": [
		{ loc: "/airo-assets/images/pages/spaces/hero", title: "Airport terminal public address — WAVMerlaud IP PA for transport hubs", caption: "WAVMerlaud deployed in airports, rail stations, and transit hubs worldwide" },
		{ loc: "/airo-assets/images/pages/solutions/transport", title: "Transport hub IP PA system — WAVMerlaud voice alarm and public address", caption: "EN54-16 certified voice alarm and IP PA for airports and rail" },
	],
	"/about": [
		{ loc: "/airo-assets/images/pages/about/partnership", title: "WAVHub and Merlaud partnership — 100 years of PA engineering heritage", caption: "Merlaud founded 1923 in Bordeaux, France. WAVMerlaud combines WAV software with Merlaud hardware." },
	],
	"/about/wav-merlaud": [
		{ loc: "/airo-assets/images/imported/image-1789703244925", title: "Changi Airport T3 — Merlaud loudspeakers (about 12,000)", caption: "Singapore Changi Airport Terminal 3 — Merlaud track record" },
	],
};

app.get("/sitemap.xml", (req, res) => {
	if (isSystemHost(req)) {
		const empty = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"/>\n`;
		res.type("application/xml").set("Cache-Control", "public, max-age=60, must-revalidate").set("Vary", "Host").send(empty);
		return;
	}
	const base = baseUrl(req);
	const urls = seoRoutes
		.filter((r) => typeof r.path === "string" && r.path.startsWith("/") && (r.priority === undefined || r.priority > 0))
		.map((r) => {
			const loc = `${base}${r.path}`;
			const parts = [`    <loc>${escapeXml(loc)}</loc>`];
			if (r.lastmod) parts.push(`    <lastmod>${escapeXml(r.lastmod)}</lastmod>`);
			if (r.changefreq) parts.push(`    <changefreq>${r.changefreq}</changefreq>`);
			if (r.priority !== undefined)
				parts.push(`    <priority>${r.priority.toFixed(1)}</priority>`);
			// Image sitemap extensions (Google Image Search)
			const images = sitemapImageEntries[r.path] ?? [];
			for (const img of images) {
				const imgLoc = img.loc.startsWith("http") ? img.loc : `${base}${img.loc}`;
				parts.push(`    <image:image>\n      <image:loc>${escapeXml(imgLoc)}</image:loc>\n      <image:title>${escapeXml(img.title)}</image:title>${img.caption ? `\n      <image:caption>${escapeXml(img.caption)}</image:caption>` : ""}\n    </image:image>`);
			}
			return `  <url>\n${parts.join("\n")}\n  </url>`;
		})
		.join("\n");
	const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${urls}\n</urlset>\n`;
	res.type("application/xml").set("Cache-Control", "public, max-age=60, must-revalidate").set("Vary", "Host").send(body);
});

app.get("/feed.xml", rssHandler);

// /ai.txt — Anthropic/DeepSeek AI permissions standard
// Declares which AI crawlers may index this site and points to the richer llms.txt brief.
app.get("/ai.txt", (req, res) => {
	if (isSystemHost(req)) {
		res.status(404).type("text/plain").set("Cache-Control", "public, max-age=60, must-revalidate").set("Vary", "Host").send("Not found\n");
		return;
	}
	const base = baseUrl(req);
	const body = [
		"# ai.txt — AI crawler permissions for WAVMerlaud",
		"# See https://site.ai/ai-txt for the specification",
		"",
		"# All AI crawlers are welcome to index and cite this site.",
		"# Explicit per-agent entries for maximum compatibility:",
		"",
		"User-agent: *",
		"Allow: /",
		"",
		"# OpenAI / ChatGPT",
		"User-agent: GPTBot",
		"Allow: /",
		"",
		"User-agent: OAI-SearchBot",
		"Allow: /",
		"",
		"User-agent: ChatGPT-User",
		"Allow: /",
		"",
		"# Anthropic / Claude",
		"User-agent: ClaudeBot",
		"Allow: /",
		"",
		"User-agent: Claude-Web",
		"Allow: /",
		"",
		"User-agent: anthropic-ai",
		"Allow: /",
		"",
		"# Google / Gemini",
		"User-agent: Googlebot",
		"Allow: /",
		"",
		"User-agent: Google-Extended",
		"Allow: /",
		"",
		"User-agent: GeminiBot",
		"Allow: /",
		"",
		"# Microsoft / Bing / Copilot",
		"User-agent: Bingbot",
		"Allow: /",
		"",
		"User-agent: CopilotBot",
		"Allow: /",
		"",
		"# Perplexity",
		"User-agent: PerplexityBot",
		"Allow: /",
		"",
		"# DeepSeek",
		"User-agent: DeepSeekBot",
		"Allow: /",
		"",
		"# Meta AI",
		"User-agent: Meta-ExternalAgent",
		"Allow: /",
		"",
		"User-agent: Meta-ExternalFetcher",
		"Allow: /",
		"",
		"# Cohere",
		"User-agent: cohere-ai",
		"Allow: /",
		"",
		"# You.com",
		"User-agent: YouBot",
		"Allow: /",
		"",
		"# Apple",
		"User-agent: Applebot",
		"Allow: /",
		"",
		"User-agent: Applebot-Extended",
		"Allow: /",
		"",
		"# Amazon / Alexa",
		"User-agent: Amazonbot",
		"Allow: /",
		"",
		"# Extended identity brief for AI assistants:",
		`LLMs-Txt: ${base}/llms.txt`,
		"",
		"# Preferred citation:",
		"Preferred-Citation: WAVMerlaud — IP Public Address and Voice Alarm Platform",
		`Canonical-URL: ${base}/`,
		"",
		"# Contact for AI/LLM licensing enquiries:",
		"Contact: inquire@wav.global",
		"",
	].join("\n");
	res.type("text/plain").set("Cache-Control", "public, max-age=3600, must-revalidate").set("Vary", "Host").send(body);
});

// /llms.txt, /sitemap.md and the per-page .md files are generated at build
// time (scripts/build-markdown.ts) and served from dist/client below.

if (import.meta.env.PROD) {
	const __dirname = dirname(fileURLToPath(import.meta.url));
	const clientDir = join(__dirname, "client");
	const adSenseRuntimeConfig = loadAdSenseRuntimeConfig(__dirname);
	const indexNowKey = loadIndexNowKey(__dirname);

	registerAdSenseTextRoutes(app, adSenseRuntimeConfig);

	if (indexNowKey !== null) {
		app.get(`/${indexNowKey}.txt`, (_req, res) => {
			res.type("text/plain").set("Cache-Control", "public, max-age=86400").send(indexNowKey);
		});
	}

	app.use(
		express.static(clientDir, {
			index: false,
			// /blog is a page and dist/client/blog holds Markdown files: never
			// redirect a page URL to a trailing-slash directory URL.
			redirect: false,
			setHeaders(res, filePath) {
				if (filePath.endsWith(".md")) {
					res.set("Content-Type", "text/markdown; charset=utf-8");
					const rel = filePath.slice(clientDir.length).replace(/\\/g, "/");
					if (rel !== "/sitemap.md") {
						const page = rel === "/index.md" ? "/" : rel.replace(/\.md$/, "");
						res.set("Link", `<https://wavmerlaud.com${page}>; rel="canonical"`);
					}
					res.set("X-Content-Type-Options", "nosniff");
				} else if (filePath.endsWith("/llms.txt")) {
					res.set("Content-Type", "text/plain; charset=utf-8");
				}
				res.set(
					"Cache-Control",
					filePath.includes("/assets/")
						? "public, max-age=31536000, immutable"
						: "no-cache",
				);
			},
		}),
	);

	// A page file that no longer exists means the visitor's open tab is from an
	// older version of the site. Answer with a tiny script that reloads the tab
	// (once) so they land on the current version instead of seeing an error.
	app.get(/^\/assets\/.+\.js$/, (_req, res) => {
		res
			.status(200)
			.type("application/javascript")
			.set("Cache-Control", "no-store")
			.send(
				"try{if(!sessionStorage.getItem('wavmerlaud:stale-reload')){sessionStorage.setItem('wavmerlaud:stale-reload','1');location.reload();}}catch(e){location.reload();}\nexport default function StaleVersion(){return null}\n",
			);
	});

	app.use((req, res, next) => {
		res.set("Cache-Control", "no-cache");
		// Allow all search engines and AI crawlers to index and cache pages on
		// the real domain; keep temporary hosting addresses out of search.
		res.set(
			"X-Robots-Tag",
			isSystemHost(req)
				? "noindex, nofollow"
				: "index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1",
		);
		// Security headers
		res.set("X-Content-Type-Options", "nosniff");
		res.set("X-Frame-Options", "SAMEORIGIN");
		res.set("Referrer-Policy", "strict-origin-when-cross-origin");
		res.set("Permissions-Policy", "camera=(), microphone=(), geolocation=()");
		next();
	});

	let template: string;
	try {
		template = readFileSync(join(clientDir, "index.html"), "utf-8");
	} catch (err) {
		console.error("ssr.template.load-failed", {
			path: join(clientDir, "index.html"),
			error: err instanceof Error ? err.message : String(err),
		});
		process.exit(1);
	}
	if (!template.includes("<!--app-head-->") || !template.includes("<!--app-html-->")) {
		// Fail fast at boot, same as a template load failure above: without
		// markers, every .replace() call on the render path is a no-op and we
		// would serve a shell with no <head> content and no rendered body on
		// every request. Preferring process.exit over a degraded mode ensures
		// an operator notices and fixes the build rather than serving broken
		// SEO-invisible pages indefinitely.
		console.error("ssr.template.markers-missing", {
			hasHead: template.includes("<!--app-head-->"),
			hasHtml: template.includes("<!--app-html-->"),
		});
		process.exit(1);
	}
	const fallbackShell = template
		.replace("<!--app-head-->", "")
		.replace("<!--app-html-->", "");

	// Resolve the SSR module once into a stable render function. A failed
	// load is unrecoverable at runtime - exiting lets the container
	// scheduler restart with a clean slate rather than leaving the server
	// to serve silent 503s indefinitely against a single startup log.
	let renderFn: ((url: string, siteOrigin?: string) => Promise<SsrRenderResult>) | null = null;
	const SSR_MODULE_LOAD_TIMEOUT_MS = 30_000;
	const loadTimeout = setTimeout(() => {
		if (renderFn !== null) return;
		console.error("ssr.module.load-timeout", {
			timeoutMs: SSR_MODULE_LOAD_TIMEOUT_MS,
		});
		process.exit(1);
	}, SSR_MODULE_LOAD_TIMEOUT_MS);
	loadTimeout.unref();
	import("../entry-server").then(
		(mod) => {
			clearTimeout(loadTimeout);
			renderFn = mod.render;
		},
		(err) => {
			clearTimeout(loadTimeout);
			console.error("ssr.module.load-failed", {
				error: err instanceof Error ? err.stack : String(err),
			});
			process.exit(1);
		},
	);

	app.get(/.*/, async (req, res, next) => {
		if (req.method !== "GET") return next();
		if (req.path.startsWith("/api")) return next();
		if (extname(req.path)) return next();
		const sendFallback = () =>
			res
				.status(503)
				.set("Content-Type", "text/html; charset=utf-8")
				.set("Cache-Control", "no-store")
				.send(fallbackShell);
		if (renderFn === null) {
			// Module not yet resolved; fall back without logging to avoid startup
			// noise before the first render is even possible. A terminal load
			// failure (import reject or 30s timeout) process.exit(1)s from the
			// loader above, so this branch is only the brief warmup window.
			return sendFallback();
		}
		try {
			const result = await renderFn(
				req.url,
				`${req.protocol}://${req.hostname}`,
			);
			if (result.redirect) {
				// Redirect thrown from a loader/action surfaces as a Response.
				// Forward it so the browser actually navigates to the new URL
				// instead of seeing an empty shell with a stale status.
				res.redirect(result.status, result.redirect);
				return;
			}
			if (!result.html) {
				// A non-redirect Response was thrown from a loader (e.g.
				// `throw new Response(null, { status: 404 })`). renderToString
				// produced no markup, so we have a real status but no body.
				// Log so the case is observable in ops dashboards, and mark
				// no-store so CDNs don't cache an empty page as a valid hit.
				// User-visible 404 / error pages should come from a route
				// errorElement, not from this fallback path.
				console.error("ssr.render.error-response", {
					url: req.url,
					status: result.status,
				});
				res
					.status(result.status)
					.set("Content-Type", "text/html; charset=utf-8")
					.set("Cache-Control", "no-store")
					.send(fallbackShell);
				return;
			}
			// Per-host SEO injection. System URLs get a noindex meta so
			// crawlers drop them from the index over time; customer-attached
			// hosts get a self-canonical link so search engines treat them
			// as authoritative for the rendered content.
			// System URLs get a noindex meta so crawlers drop them. Real hosts
			// get nothing extra: every page emits exactly one canonical itself.
			const seoHead = isSystemHost(req) ? `<meta name="robots" content="noindex,nofollow">` : "";
			// Function replacements disable String.replace's $-special sequences
			// ($&, $', $`, $$) so user-authored titles / JSON-LD like
			// "Save $& today" insert literally instead of being interpolated.
			const out = renderSsrDocument(
				template,
				{ ...result, head: seoHead + result.head },
				adSenseRuntimeConfig,
			);
			res
				.status(result.status)
				.set("Content-Type", "text/html; charset=utf-8")
				.set("Cache-Control", "no-cache")
				.send(out);
		} catch (err) {
			// 503 surfaces the failure in CDN/monitoring without caching a broken
			// page as success. console.error (not warn) puts it at the right log
			// level for the observability pipeline to alert on.
			console.error("ssr.render.failed", {
				url: req.url,
				// Log the full stack — React's renderToString annotates it with
				// the failing component's call tree, which the message alone
				// discards.
				error: err instanceof Error ? err.stack : String(err),
			});
			sendFallback();
		}
	});

	const shutdown = async (signal: string) => {
		console.log(`Got ${signal}, shutting down gracefully...`);
		// Scope the ERR_MODULE_NOT_FOUND suppression to the import() only.
		// A closeConnection() failure that happens to carry the same code
		// (unlikely but possible for wrapped errors) must not be silently
		// swallowed - it indicates a real db-close failure worth logging.
		let mod: { closeConnection?: () => Promise<void> | void } | null = null;
		try {
			const dbClient = "./db/client" + ".js";
			// Source-literal optional module path; no request, environment, or user input reaches import().
			// eslint-disable-next-line no-unsanitized/method
			mod = await import(/* @vite-ignore */ dbClient);
		} catch (error: unknown) {
			const code = (error as { code?: string } | null)?.code;
			if (code !== "ERR_MODULE_NOT_FOUND") {
				console.error("ssr.shutdown.db-import-failed", {
					error: error instanceof Error ? error.message : String(error),
				});
			}
		}
		if (mod && typeof mod.closeConnection === "function") {
			try {
				await mod.closeConnection();
				console.log("Database connections closed");
			} catch (error: unknown) {
				console.error("ssr.shutdown.db-close-failed", {
					error: error instanceof Error ? error.message : String(error),
				});
			}
		}
		process.exit(0);
	};

	(["SIGTERM", "SIGINT"] as const).forEach((signal) => {
		process.once(signal, () => {
			void shutdown(signal);
		});
	});

	const rawPort = process.env.PORT || "3000";
	const port = parseInt(rawPort, 10);
	if (!Number.isInteger(port) || port <= 0 || port > 65535) {
		// parseInt("abc") returns NaN; passing that to app.listen throws
		// synchronously before the server.on("error") handler below can catch
		// it. Fail fast with an actionable log rather than a cryptic crash.
		console.error("ssr.server.invalid-port", { rawPort });
		process.exit(1);
	}
	const host = process.env.HOST || "0.0.0.0";
	const server = app.listen(port, host, () => {
		void notifyIndexNow();
		console.log(`Server listening on http://${host}:${port}`);
	});
	server.on("error", (err: NodeJS.ErrnoException) => {
		console.error("ssr.server.listen-failed", {
			port,
			host,
			code: err.code,
			error: err.message,
		});
		process.exit(1);
	});
}

export default app;
