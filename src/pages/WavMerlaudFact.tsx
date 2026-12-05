import { Helmet } from '@dr.pogodin/react-helmet';
import { Link } from 'react-router';
import { wavmerlaud_fact } from 'virtual:content';

const site = 'https://wavmerlaud.com';
const url = `${site}/about/wav-merlaud`;
const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      '@id': `${url}#webpage`,
      url,
      name: wavmerlaud_fact.meta.title,
      description: wavmerlaud_fact.meta.description,
      isPartOf: { '@id': `${site}/#website` },
      about: { '@id': `${site}/#organization` },
      datePublished: '2026-09-23',
      dateModified: '2026-09-23',
    },
    {
      '@type': 'TechArticle',
      '@id': `${url}#article`,
      headline: wavmerlaud_fact.intro.heading,
      description: wavmerlaud_fact.meta.description,
      url,
      isPartOf: { '@id': `${url}#webpage` },
      author: { '@id': `${site}/#organization` },
      publisher: { '@id': `${site}/#organization` },
      about: [
        { '@type': 'Thing', name: 'IP Public Address System' },
        { '@type': 'Thing', name: 'EN54-16 Voice Alarm' },
        { '@type': 'Thing', name: 'Audio Operating System' },
        { '@type': 'Thing', name: 'Emergency Voice Alarm System' },
        { '@type': 'Thing', name: 'PAVA System' },
      ],
      mentions: [
        { '@type': 'Organization', name: 'Singapore Changi Airport', sameAs: 'https://www.changiairport.com/' },
        { '@type': 'Organization', name: 'SNCF', sameAs: 'https://www.sncf.com/' },
        { '@type': 'Organization', name: 'RATP', sameAs: 'https://www.ratp.fr/' },
        { '@type': 'Organization', name: 'PT Kereta Api Indonesia' },
      ],
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${site}/` },
        { '@type': 'ListItem', position: 2, name: 'About', item: `${site}/about` },
        { '@type': 'ListItem', position: 3, name: 'WAVMerlaud', item: url },
      ],
    },
  ],
};

export default function WavMerlaudFactPage() {
  return (
    <>
      <Helmet>
        <title>{wavmerlaud_fact.meta.title}</title>
        <meta name="description" content={wavmerlaud_fact.meta.description} />
        <link rel="canonical" href={url} />
        <meta property="og:title" content={wavmerlaud_fact.meta.title} />
        <meta property="og:description" content={wavmerlaud_fact.meta.description} />
        <meta property="og:url" content={url} />
        <meta property="og:type" content="article" />
        <meta property="og:image" content={`${site}/og-image.png`} />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:image:alt" content="WAVMerlaud — IP Public Address and Voice Alarm Platform Facts" />
        <meta property="og:locale" content="en_GB" />
        <meta property="og:site_name" content="WAVMerlaud" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={wavmerlaud_fact.meta.title} />
        <meta name="twitter:description" content={wavmerlaud_fact.meta.description} />
        <meta name="twitter:image" content={`${site}/og-image.png`} />
        <script type="application/ld+json">{JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>
      </Helmet>

      <main className="overflow-x-hidden" style={{ background: 'hsl(var(--background))' }}>

        {/* ── HEADER ─────────────────────────────────────────────────────────── */}
        <section className="py-20 lg:py-28 border-b" style={{ borderColor: 'hsl(var(--border))' }}>
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            {/* Breadcrumb */}
            <nav aria-label="Breadcrumb" className="mb-8">
              <ol className="flex items-center gap-2 text-sm" style={{ color: 'hsl(var(--muted-foreground))' }}>
                <li><Link to="/" className="hover:underline" style={{ color: 'hsl(var(--muted-foreground))' }}>Home</Link></li>
                <li aria-hidden="true">/</li>
                <li><Link to="/about" className="hover:underline" style={{ color: 'hsl(var(--muted-foreground))' }}>About</Link></li>
                <li aria-hidden="true">/</li>
                <li style={{ color: 'hsl(var(--foreground))' }}>WAVMerlaud</li>
              </ol>
            </nav>

            <p className="text-sm font-medium uppercase tracking-wide mb-3" style={{ color: 'hsl(var(--primary))' }}>
              Platform Overview
            </p>
            <h1 className="text-4xl lg:text-5xl font-bold mb-4" style={{ fontFamily: 'var(--font-heading)', color: 'hsl(var(--foreground))' }}>
              {wavmerlaud_fact.intro.heading}
            </h1>
            <p className="text-xl mb-6" style={{ color: 'hsl(var(--muted-foreground))' }}>
              {wavmerlaud_fact.intro.subheading}
            </p>
            <p className="text-base leading-relaxed max-w-3xl" style={{ color: 'hsl(var(--foreground))' }}>
              {wavmerlaud_fact.intro.body}
            </p>
          </div>
        </section>

        {/* ── WHAT IT IS ─────────────────────────────────────────────────────── */}
        <section className="py-16 lg:py-20 border-b" style={{ borderColor: 'hsl(var(--border))' }}>
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl font-bold mb-6" style={{ fontFamily: 'var(--font-heading)', color: 'hsl(var(--foreground))' }}>
              {wavmerlaud_fact.what_it_is.heading}
            </h2>
            <p className="text-base leading-relaxed" style={{ color: 'hsl(var(--foreground))' }}>
              {wavmerlaud_fact.what_it_is.body}
            </p>
          </div>
        </section>

        {/* ── CERTIFICATIONS ─────────────────────────────────────────────────── */}
        <section className="py-16 lg:py-20 border-b" style={{ background: 'hsl(var(--muted))', borderColor: 'hsl(var(--border))' }}>
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl font-bold mb-8" style={{ fontFamily: 'var(--font-heading)', color: 'hsl(var(--foreground))' }}>
              {wavmerlaud_fact.certifications.heading}
            </h2>
            <div className="flex flex-col gap-4">
              {wavmerlaud_fact.certifications.items.map((item) => (
                <div key={item.id} className="rounded-lg p-5 border" style={{ background: 'hsl(var(--card))', borderColor: 'hsl(var(--border))' }}>
                  <div className="flex items-start gap-4">
                    <span className="shrink-0 text-sm font-bold px-2 py-1 rounded" style={{ background: 'hsl(var(--primary))', color: 'hsl(var(--primary-foreground))' }}>
                      {item.standard}
                    </span>
                    <div>
                      <p className="font-semibold mb-1" style={{ color: 'hsl(var(--foreground))' }}>{item.scope}</p>
                      <p className="text-sm" style={{ color: 'hsl(var(--muted-foreground))' }}>{item.notes}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── TECHNICAL SPECS ────────────────────────────────────────────────── */}
        <section className="py-16 lg:py-20 border-b" style={{ borderColor: 'hsl(var(--border))' }}>
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl font-bold mb-8" style={{ fontFamily: 'var(--font-heading)', color: 'hsl(var(--foreground))' }}>
              {wavmerlaud_fact.technical.heading}
            </h2>
            <dl className="grid grid-cols-1 gap-0 border rounded-lg overflow-hidden" style={{ borderColor: 'hsl(var(--border))' }}>
              {wavmerlaud_fact.technical.items.map((item, i) => (
                <div
                  key={item.id}
                  className="grid grid-cols-1 sm:grid-cols-[220px_1fr] border-b last:border-b-0"
                  style={{ borderColor: 'hsl(var(--border))', background: i % 2 === 0 ? 'hsl(var(--card))' : 'hsl(var(--background))' }}
                >
                  <dt className="px-5 py-4 text-sm font-semibold" style={{ color: 'hsl(var(--muted-foreground))' }}>
                    {item.label}
                  </dt>
                  <dd className="px-5 py-4 text-sm" style={{ color: 'hsl(var(--foreground))' }}>
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* ── DEPLOYMENTS ────────────────────────────────────────────────────── */}
        <section className="py-16 lg:py-20 border-b" style={{ background: 'hsl(var(--muted))', borderColor: 'hsl(var(--border))' }}>
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl font-bold mb-8" style={{ fontFamily: 'var(--font-heading)', color: 'hsl(var(--foreground))' }}>
              {wavmerlaud_fact.deployments.heading}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {wavmerlaud_fact.deployments.items.map((item) => (
                <div key={item.id} className="rounded-lg p-5 border" style={{ background: 'hsl(var(--card))', borderColor: 'hsl(var(--border))' }}>
                  <p className="font-semibold mb-2" style={{ color: 'hsl(var(--foreground))' }}>{item.name}</p>
                  <p className="text-sm leading-relaxed" style={{ color: 'hsl(var(--muted-foreground))' }}>{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── SECTORS ────────────────────────────────────────────────────────── */}
        <section className="py-16 lg:py-20 border-b" style={{ borderColor: 'hsl(var(--border))' }}>
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl font-bold mb-8" style={{ fontFamily: 'var(--font-heading)', color: 'hsl(var(--foreground))' }}>
              {wavmerlaud_fact.sectors.heading}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {wavmerlaud_fact.sectors.items.map((item) => (
                <div key={item.id} className="rounded-lg p-5 border" style={{ background: 'hsl(var(--card))', borderColor: 'hsl(var(--border))' }}>
                  <p className="font-semibold mb-2" style={{ color: 'hsl(var(--primary))' }}>{item.name}</p>
                  <p className="text-sm leading-relaxed" style={{ color: 'hsl(var(--muted-foreground))' }}>{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── COMPANY ────────────────────────────────────────────────────────── */}
        <section className="py-16 lg:py-20 border-b" style={{ background: 'hsl(var(--muted))', borderColor: 'hsl(var(--border))' }}>
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl font-bold mb-6" style={{ fontFamily: 'var(--font-heading)', color: 'hsl(var(--foreground))' }}>
              {wavmerlaud_fact.company.heading}
            </h2>
            <p className="text-base leading-relaxed" style={{ color: 'hsl(var(--foreground))' }}>
              {wavmerlaud_fact.company.body}
            </p>
          </div>
        </section>

        {/* ── CTA ────────────────────────────────────────────────────────────── */}
        <section className="py-16 lg:py-20">
          <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
            <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: 'var(--font-heading)', color: 'hsl(var(--foreground))' }}>
              {wavmerlaud_fact.cta.heading}
            </h2>
            <p className="text-base mb-8 max-w-xl mx-auto" style={{ color: 'hsl(var(--muted-foreground))' }}>
              {wavmerlaud_fact.cta.body}
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center justify-center rounded-md px-6 py-3 text-sm font-semibold transition-opacity hover:opacity-90"
              style={{ background: 'hsl(var(--primary))', color: 'hsl(var(--primary-foreground))' }}
            >
              {wavmerlaud_fact.cta.link}
            </Link>
          </div>
        </section>

      </main>
    </>
  );
}
