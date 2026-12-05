import { Helmet } from '@dr.pogodin/react-helmet';
import { Link } from 'react-router';

const site = 'https://wavmerlaud.com';
const url = `${site}/privacy`;
const title = 'Privacy Policy — WAVMerlaud';
const description =
  'WAVMerlaud privacy policy: how we collect, use, and protect personal data submitted through wavmerlaud.com.';
const LAST_UPDATED = '28 November 2026';

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      '@id': `${url}#webpage`,
      url,
      name: title,
      description,
      isPartOf: { '@id': `${site}/#website` },
      about: { '@id': `${site}/#organization` },
      datePublished: '2026-11-28',
      dateModified: '2026-11-28',
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${site}/` },
        { '@type': 'ListItem', position: 2, name: 'Privacy Policy', item: url },
      ],
    },
  ],
};

function Section({ title: t, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mb-10">
      <h2
        className="text-lg font-semibold mb-4"
        style={{ color: 'hsl(var(--foreground))' }}
      >
        {t}
      </h2>
      <div
        className="text-sm leading-relaxed flex flex-col gap-3"
        style={{ color: 'hsl(var(--muted-foreground))' }}
      >
        {children}
      </div>
    </section>
  );
}

export default function PrivacyPage() {
  return (
    <>
      <Helmet>
        <title>{title}</title>
        <meta name="description" content={description} />
        <link rel="canonical" href={url} />
        <meta name="robots" content="noindex, follow" />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={url} />
        <meta property="og:image" content={`${site}/og-image.png`} />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:locale" content="en_GB" />
        <meta property="og:site_name" content="WAVMerlaud" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={title} />
        <meta name="twitter:description" content={description} />
        <meta name="twitter:image" content={`${site}/og-image.png`} />
        <script type="application/ld+json">
          {JSON.stringify(jsonLd).replace(/</g, '\\u003c')}
        </script>
      </Helmet>

      <main className="overflow-x-hidden" style={{ background: 'hsl(var(--background))' }}>
        {/* Header band */}
        <section
          className="relative pt-28 pb-14 border-b"
          style={{
            background: 'hsl(var(--surface-deeper))',
            borderColor: 'hsl(var(--border))',
          }}
        >
          <div
            className="absolute pointer-events-none"
            style={{
              top: '-30%',
              left: '-5%',
              width: '50%',
              height: '130%',
              background:
                'radial-gradient(ellipse 50% 55% at 30% 50%, hsl(var(--primary) / 0.07) 0%, transparent 65%)',
            }}
          />
          <div className="relative max-w-3xl mx-auto px-6 lg:px-8">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-8 h-px" style={{ background: 'hsl(var(--primary))' }} />
              <span
                className="text-xs font-semibold tracking-widest uppercase"
                style={{ color: 'hsl(var(--primary))' }}
              >
                Legal
              </span>
            </div>
            <h1
              className="text-3xl sm:text-4xl font-bold mb-3"
              style={{ color: 'hsl(var(--foreground))' }}
            >
              Privacy Policy
            </h1>
            <p className="text-sm" style={{ color: 'hsl(var(--muted-foreground))' }}>
              Last updated: {LAST_UPDATED}
            </p>
          </div>
        </section>

        {/* Body */}
        <div className="max-w-3xl mx-auto px-6 lg:px-8 py-16">
          <Section title="1. Who we are">
            <p>
              This website is operated by <strong style={{ color: 'hsl(var(--foreground))' }}>WAVHub Inc.</strong> ("WAVMerlaud", "we", "us", "our"), the software platform and integration partner behind the WAVMerlaud Audio OS. Our contact address for privacy matters is{' '}
              <a href="mailto:inquire@wav.global" style={{ color: 'hsl(var(--primary))' }}>
                inquire@wav.global
              </a>.
            </p>
            <p>
              Hardware components of the WAVMerlaud platform are manufactured by Merlaud SAS, Bordeaux, France (founded 1923). Merlaud SAS is a separate legal entity; this policy covers data collected through wavmerlaud.com only.
            </p>
          </Section>

          <Section title="2. What data we collect">
            <p>We collect personal data only when you voluntarily provide it:</p>
            <ul className="list-disc list-inside flex flex-col gap-2 ml-2">
              <li>
                <strong style={{ color: 'hsl(var(--foreground))' }}>Site assessment enquiries</strong> — name, email address, company name, site location, and any details you include in the assessment request form at{' '}
                <Link to="/contact" style={{ color: 'hsl(var(--primary))' }}>/contact</Link>.
              </li>
              <li>
                <strong style={{ color: 'hsl(var(--foreground))' }}>General contact</strong> — name, email address, and message content submitted through any contact form on this site.
              </li>
            </ul>
            <p>
              We do not use cookies for tracking or advertising. We do not use Google Analytics, Facebook Pixel, or any third-party behavioural tracking scripts. We count visits with self-hosted, cookie-free analytics that do not collect personal information. Standard server access logs (IP address, browser user-agent, requested URL, timestamp) may be retained for up to 30 days for security and operational purposes.
            </p>
          </Section>

          <Section title="3. How we use your data">
            <p>We use the data you submit solely to:</p>
            <ul className="list-disc list-inside flex flex-col gap-2 ml-2">
              <li>Respond to your enquiry or site assessment request.</li>
              <li>Arrange and conduct a site assessment if you request one.</li>
              <li>Send you information directly related to your enquiry.</li>
            </ul>
            <p>
              We do not use your data for automated decision-making, profiling, or marketing without your explicit consent. We do not sell, rent, or share your personal data with third parties for their own marketing purposes.
            </p>
          </Section>

          <Section title="4. Legal basis for processing (GDPR)">
            <p>
              Where the General Data Protection Regulation (EU) 2016/679 or the UK GDPR applies, our legal basis for processing your personal data is:
            </p>
            <ul className="list-disc list-inside flex flex-col gap-2 ml-2">
              <li>
                <strong style={{ color: 'hsl(var(--foreground))' }}>Legitimate interests</strong> — responding to business enquiries and conducting site assessments you have requested.
              </li>
              <li>
                <strong style={{ color: 'hsl(var(--foreground))' }}>Contract performance</strong> — where your enquiry leads to a commercial engagement.
              </li>
            </ul>
          </Section>

          <Section title="5. Data retention">
            <p>
              We retain enquiry and contact data for up to 3 years from the date of last contact, or for as long as necessary to fulfil any resulting commercial relationship, whichever is longer. You may request deletion at any time (see Section 7).
            </p>
          </Section>

          <Section title="6. Data transfers">
            <p>
              Your data is processed and stored on servers operated by our hosting provider within the European Economic Area or equivalent jurisdictions with adequate data protection standards. We do not transfer personal data to countries without adequate protection unless appropriate safeguards (such as Standard Contractual Clauses) are in place.
            </p>
          </Section>

          <Section title="7. Your rights">
            <p>Depending on your jurisdiction, you may have the right to:</p>
            <ul className="list-disc list-inside flex flex-col gap-2 ml-2">
              <li>Access the personal data we hold about you.</li>
              <li>Correct inaccurate or incomplete data.</li>
              <li>Request erasure of your data ("right to be forgotten").</li>
              <li>Restrict or object to processing.</li>
              <li>Data portability.</li>
              <li>Withdraw consent at any time (where processing is based on consent).</li>
            </ul>
            <p>
              To exercise any of these rights, email us at{' '}
              <a href="mailto:inquire@wav.global" style={{ color: 'hsl(var(--primary))' }}>
                inquire@wav.global
              </a>{' '}
              with the subject line "Privacy Request". We will respond within 30 days.
            </p>
          </Section>

          <Section title="8. Security">
            <p>
              We implement appropriate technical and organisational measures to protect your personal data against unauthorised access, loss, or disclosure. All data in transit is encrypted via TLS. Access to enquiry data is restricted to personnel who need it to respond to your request.
            </p>
          </Section>

          <Section title="9. Third-party services">
            <p>
              This website is hosted on infrastructure provided by Railway Corp. and served through Cloudflare, Inc. Their privacy policies apply to hosting-level data processing. Form submissions are delivered to us by email. We do not embed third-party social media widgets, advertising networks, or analytics scripts that would independently collect your data.
            </p>
            <p>
              AI crawlers (GPTBot, ClaudeBot, PerplexityBot, and others) are permitted to index the public content of this site. No personal data submitted through forms is accessible to these crawlers.
            </p>
          </Section>

          <Section title="10. Changes to this policy">
            <p>
              We may update this policy from time to time. The "Last updated" date at the top of this page reflects the most recent revision. Continued use of this site after a change constitutes acceptance of the updated policy.
            </p>
          </Section>

          <Section title="11. Contact">
            <p>
              For any privacy-related questions or requests, contact us at:{' '}
              <a href="mailto:inquire@wav.global" style={{ color: 'hsl(var(--primary))' }}>
                inquire@wav.global
              </a>
            </p>
          </Section>

          <div className="mt-12 pt-8 border-t" style={{ borderColor: 'hsl(var(--border))' }}>
            <Link to="/" className="text-sm font-medium" style={{ color: 'hsl(var(--primary))' }}>
              ← Back to WAVMerlaud
            </Link>
            <span className="mx-4" style={{ color: 'hsl(var(--border))' }}>|</span>
            <Link to="/terms" className="text-sm font-medium" style={{ color: 'hsl(var(--muted-foreground))' }}>
              Terms of Use →
            </Link>
          </div>
        </div>
      </main>
    </>
  );
}
