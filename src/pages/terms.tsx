import { Helmet } from '@dr.pogodin/react-helmet';
import { Link } from 'react-router';

const site = 'https://wavmerlaud.com';
const url = `${site}/terms`;
const title = 'Terms of Use — WAVMerlaud';
const description =
  'Terms governing use of the WAVMerlaud website (wavmerlaud.com), including intellectual property, disclaimers, and limitations of liability.';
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
        { '@type': 'ListItem', position: 2, name: 'Terms of Use', item: url },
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

export default function TermsPage() {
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
              right: '-5%',
              width: '50%',
              height: '130%',
              background:
                'radial-gradient(ellipse 50% 55% at 70% 50%, hsl(var(--accent) / 0.06) 0%, transparent 65%)',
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
              Terms of Use
            </h1>
            <p className="text-sm" style={{ color: 'hsl(var(--muted-foreground))' }}>
              Last updated: {LAST_UPDATED}
            </p>
          </div>
        </section>

        {/* Body */}
        <div className="max-w-3xl mx-auto px-6 lg:px-8 py-16">
          <Section title="1. Acceptance of terms">
            <p>
              By accessing or using wavmerlaud.com (the "Site"), you agree to be bound by these Terms of Use. If you do not agree, please do not use the Site. These terms apply to all visitors, users, and others who access the Site.
            </p>
          </Section>

          <Section title="2. About the Site">
            <p>
              The Site is operated by <strong style={{ color: 'hsl(var(--foreground))' }}>WAVHub Inc.</strong> ("WAVMerlaud", "we", "us", "our"). It provides information about the WAVMerlaud Audio OS — an IP public address and voice alarm platform — and allows prospective customers to request a site assessment.
            </p>
            <p>
              The Site is an informational and commercial enquiry platform. It does not constitute an offer to sell or a binding commercial agreement. All commercial terms are agreed separately in writing.
            </p>
          </Section>

          <Section title="3. Intellectual property">
            <p>
              All content on this Site — including text, graphics, logos, images, audio clips, and software — is the property of WAVHub Inc. or its content suppliers and is protected by applicable intellectual property laws.
            </p>
            <p>
              You may view, download, and print content from the Site for your own personal, non-commercial reference only. You may not reproduce, distribute, modify, create derivative works from, publicly display, or commercially exploit any content without our prior written consent.
            </p>
            <p>
              The WAVMerlaud name, logo, and product names are trademarks of WAVHub Inc. The Merlaud name and logo are trademarks of Merlaud SAS. Unauthorised use is prohibited.
            </p>
          </Section>

          <Section title="4. Use of the Site">
            <p>You agree not to:</p>
            <ul className="list-disc list-inside flex flex-col gap-2 ml-2">
              <li>Use the Site for any unlawful purpose or in violation of any applicable laws or regulations.</li>
              <li>Attempt to gain unauthorised access to any part of the Site or its related systems.</li>
              <li>Transmit any harmful, offensive, or disruptive content through the Site's contact forms.</li>
              <li>Use automated tools to scrape, crawl, or harvest data from the Site in a manner that disrupts its operation.</li>
              <li>Impersonate any person or entity or misrepresent your affiliation with any person or entity.</li>
            </ul>
          </Section>

          <Section title="5. Accuracy of information">
            <p>
              We endeavour to keep the information on this Site accurate and up to date. However, we make no warranties or representations, express or implied, as to the completeness, accuracy, reliability, suitability, or availability of any information on the Site.
            </p>
            <p>
              Technical specifications, certifications, and performance figures are provided for general guidance only. Final specifications for any deployment are confirmed in writing as part of the commercial engagement process.
            </p>
          </Section>

          <Section title="6. Disclaimer of warranties">
            <p>
              The Site is provided on an "as is" and "as available" basis without any warranties of any kind, either express or implied, including but not limited to implied warranties of merchantability, fitness for a particular purpose, or non-infringement.
            </p>
            <p>
              We do not warrant that the Site will be uninterrupted, error-free, or free of viruses or other harmful components.
            </p>
          </Section>

          <Section title="7. Limitation of liability">
            <p>
              To the fullest extent permitted by applicable law, WAVHub Inc. shall not be liable for any indirect, incidental, special, consequential, or punitive damages arising out of or in connection with your use of, or inability to use, the Site or its content.
            </p>
            <p>
              Our total liability to you for any claim arising out of or relating to these Terms or the Site shall not exceed the amount you paid us in the twelve months preceding the claim (which, for a free informational site, is zero).
            </p>
          </Section>

          <Section title="8. Third-party links">
            <p>
              The Site may contain links to third-party websites. These links are provided for your convenience only. We have no control over the content of those sites and accept no responsibility for them or for any loss or damage that may arise from your use of them.
            </p>
          </Section>

          <Section title="9. Privacy">
            <p>
              Your use of the Site is also governed by our{' '}
              <Link to="/privacy" style={{ color: 'hsl(var(--primary))' }}>
                Privacy Policy
              </Link>
              , which is incorporated into these Terms by reference.
            </p>
          </Section>

          <Section title="10. Governing law">
            <p>
              These Terms shall be governed by and construed in accordance with the laws of the Republic of the Philippines, without regard to its conflict of law provisions. Any disputes arising under these Terms shall be subject to the exclusive jurisdiction of the courts of the Philippines.
            </p>
          </Section>

          <Section title="11. Changes to these terms">
            <p>
              We reserve the right to modify these Terms at any time. Changes take effect immediately upon posting to the Site. The "Last updated" date at the top of this page reflects the most recent revision. Your continued use of the Site after any changes constitutes your acceptance of the new Terms.
            </p>
          </Section>

          <Section title="12. Contact">
            <p>
              If you have any questions about these Terms, please contact us at:{' '}
              <a href="mailto:inquire@wav.global" style={{ color: 'hsl(var(--primary))' }}>
                inquire@wav.global
              </a>
            </p>
          </Section>

          <div className="mt-12 pt-8 border-t" style={{ borderColor: 'hsl(var(--border))' }}>
            <Link to="/privacy" className="text-sm font-medium" style={{ color: 'hsl(var(--muted-foreground))' }}>
              ← Privacy Policy
            </Link>
            <span className="mx-4" style={{ color: 'hsl(var(--border))' }}>|</span>
            <Link to="/" className="text-sm font-medium" style={{ color: 'hsl(var(--primary))' }}>
              Back to WAVMerlaud →
            </Link>
          </div>
        </div>
      </main>
    </>
  );
}
