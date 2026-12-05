/**
 * Site-assessment form handler. Emails each submission through send-lead.ts
 * (SMTP settings in Railway). Replaces GoDaddy's Inbox forwarding, which
 * stops working once the Airo subscription ends.
 *
 * Browser payload (unchanged from the Airo export):
 *   { conversation: { messages_attributes: [{ body }], data: { Label: value } },
 *     user: { email, name }, _gotcha? }
 */
import type { Request, Response } from "express";
import { clean, sendLead } from "../../../lib/send-lead";

const FORM_TITLES: Record<string, string> = {
	"site-assessment": "Site assessment request",
};

// 5 submissions per minute per visitor (in memory; resets on restart).
const RATE_LIMIT = 5;
const RATE_WINDOW_MS = 60_000;
const buckets = new Map<string, { count: number; resetAt: number }>();

function isRateLimited(ip: string): boolean {
	const now = Date.now();
	for (const [key, b] of buckets) if (now > b.resetAt) buckets.delete(key);
	const bucket = buckets.get(ip);
	if (!bucket) {
		buckets.set(ip, { count: 1, resetAt: now + RATE_WINDOW_MS });
		return false;
	}
	if (bucket.count >= RATE_LIMIT) return true;
	bucket.count++;
	return false;
}

function visitorIp(req: Request): string {
	const cf = req.headers["cf-connecting-ip"];
	if (typeof cf === "string" && cf.trim()) return cf.trim();
	return req.ip ?? "unknown";
}

export default async function handler(req: Request, res: Response): Promise<void> {
	const formName = String(req.params.formName ?? "");
	const formTitle = Object.hasOwn(FORM_TITLES, formName) ? FORM_TITLES[formName] : undefined;
	if (!formTitle) {
		res.status(404).json({ success: false, error: "Unknown form" });
		return;
	}

	const body = (req.body ?? {}) as Record<string, any>;

	// Hidden field people never fill in but spam bots do: accept quietly, send nothing.
	if (typeof body._gotcha === "string" && body._gotcha.trim()) {
		res.status(200).json({ success: true });
		return;
	}

	const name = clean(body.user?.name);
	const email = clean(body.user?.email);
	if (!email) {
		res.status(400).json({ success: false, error: "Please enter your email address." });
		return;
	}

	if (isRateLimited(visitorIp(req))) {
		res.status(429).json({ success: false, error: "Too many requests. Please wait a minute and try again." });
		return;
	}

	const fields: Record<string, string> = { Name: name, Email: email };
	const data = body.conversation?.data;
	if (data && typeof data === "object") {
		for (const [label, value] of Object.entries(data)) {
			if (label.startsWith("__")) continue;
			const v = clean(value);
			if (v) fields[clean(label).slice(0, 80) || "Field"] = v;
		}
	}
	fields.Message = clean(body.conversation?.messages_attributes?.[0]?.body);

	const sent = await sendLead({ formName: formTitle, replyTo: email, fields });
	if (!sent) {
		res.status(503).json({ success: false, error: "not-sent" });
		return;
	}
	res.status(200).json({ success: true });
}
