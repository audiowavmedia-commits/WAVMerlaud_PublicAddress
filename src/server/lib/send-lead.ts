import nodemailer, { type Transporter } from 'nodemailer';

/**
 * Emails a website form submission (lead) to the WAVMerlaud inbox.
 *
 * Configured entirely through environment variables (set them in Railway):
 *   SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS  – outgoing mail server login
 *   LEADS_TO    – where leads are delivered (comma-separate several addresses)
 *   LEADS_FROM  – sender address shown on the email (defaults to SMTP_USER)
 *
 * Nothing is faked: if email is not configured or sending fails, the caller
 * returns an error so the visitor is told to call instead of seeing a false
 * "thank you".
 */

const MAX_FIELD_LENGTH = 5000;

let transporter: Transporter | null = null;

function getTransporter(): Transporter | null {
  if (transporter) return transporter;
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) return null;
  const port = Number(SMTP_PORT || 465);
  transporter = nodemailer.createTransport({
    host: SMTP_HOST,
    port,
    secure: port === 465,
    auth: { user: SMTP_USER, pass: SMTP_PASS },
  });
  return transporter;
}

export function clean(value: unknown): string {
  if (typeof value !== 'string') return '';
  return value.replace(/\r/g, '').trim().slice(0, MAX_FIELD_LENGTH);
}

/** Single-line values only, so a visitor cannot inject extra email headers. */
function oneLine(value: string): string {
  return value.replace(/\n+/g, ' ').slice(0, 200);
}

export async function sendLead(options: {
  formName: string;
  replyTo?: string;
  fields: Record<string, string>;
}): Promise<boolean> {
  const mailer = getTransporter();
  const to = process.env.LEADS_TO;
  if (!mailer || !to) {
    console.error('lead.email.not-configured', { form: options.formName });
    return false;
  }

  const lines = Object.entries(options.fields)
    .filter(([, v]) => v)
    .map(([k, v]) => `${k}:\n${v}\n`);

  const name = oneLine(options.fields['Name'] || 'Website visitor');
  try {
    await mailer.sendMail({
      from: process.env.LEADS_FROM || process.env.SMTP_USER,
      to,
      replyTo: options.replyTo ? oneLine(options.replyTo) : undefined,
      subject: `[WAVMerlaud website] ${oneLine(options.formName)} — ${name}`,
      text: `${lines.join('\n')}\nReceived: ${new Date().toISOString()}\n`,
    });
    return true;
  } catch (err) {
    console.error('lead.email.failed', {
      form: options.formName,
      error: err instanceof Error ? err.name : 'unknown',
    });
    return false;
  }
}

/** Hidden "website" field that people never fill in but spam bots do. */
export function isSpam(body: Record<string, unknown>): boolean {
  return typeof body.website === 'string' && body.website.trim() !== '';
}
