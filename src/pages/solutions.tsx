import { Link, useLocation } from 'react-router';
import { Helmet } from '@dr.pogodin/react-helmet';
import { motion, useInView } from 'motion/react';
import { useRef, useState, useMemo } from 'react';
import React from 'react';
import { solutions } from 'virtual:content';

const site = 'https://wavmerlaud.com';

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: 'easeOut' as const } },
};
const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.09 } } };

// Chrome-only icon map keyed by slug — no content values
const SECTOR_ICONS: Record<string, React.ReactElement> = {
  transport: (
    <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5" aria-hidden="true">
      <path d="M3 12h18M3 12l4-4m-4 4l4 4M21 12l-4-4m4 4l-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="12" cy="12" r="2" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  ),
  retail: (
    <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5" aria-hidden="true">
      <path d="M3 6h18l-2 9H5L3 6z" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="9" cy="20" r="1.2" stroke="currentColor" strokeWidth="1.4" />
      <circle cx="17" cy="20" r="1.2" stroke="currentColor" strokeWidth="1.4" />
      <path d="M3 6L2 3H1" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  ),
  supermarkets: (
    <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5" aria-hidden="true">
      <rect x="2" y="7" width="20" height="14" rx="2" stroke="currentColor" strokeWidth="1.6" />
      <path d="M16 7V5a4 4 0 00-8 0v2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M8 12h8M8 16h5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  ),
  stadia: (
    <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5" aria-hidden="true">
      <ellipse cx="12" cy="12" rx="9" ry="5" stroke="currentColor" strokeWidth="1.6" />
      <path d="M3 12c0 4 4 7 9 7s9-3 9-7" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M12 7v10" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  ),
  education: (
    <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5" aria-hidden="true">
      <path d="M12 3L2 8l10 5 10-5-10-5z" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M2 8v6M6 10.5v5a6 6 0 0012 0v-5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  industrial: (
    <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5" aria-hidden="true">
      <path d="M2 20V10l5-5 5 5V8l5-5 5 5v12H2z" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="9" y="14" width="6" height="6" rx="0.5" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  ),
};

// Chrome-only: maps slug to its media slot URL (no user-visible text)
const SECTOR_IMAGE_SLOTS: Record<string, string> = {
  stadia: '/airo-assets/images/pages/solutions/stadia',
  retail: '/airo-assets/images/pages/solutions/retail',
  supermarkets: '/airo-assets/images/pages/solutions/supermarkets',
  industrial: '/airo-assets/images/pages/solutions/industrial',
};
const SECTOR_VIDEO_SLUGS = new Set(['transport', 'education']);

// ─── Signal wave bg (no content) ─────────────────────────────────────────────
function SignalWave({ color, delay = 0, amplitude = 1 }: { color: string; delay?: number; amplitude?: number }) {
  const pts = useMemo(() => Array.from({ length: 120 }, (_, i) => {
    const x = (i / 119) * 100;
    const y = 50 + Math.sin((i / 119) * Math.PI * 10) * 28 * amplitude * Math.sin((i / 119) * Math.PI);
    return `${x},${y}`;
  }).join(' '), [amplitude]);
  return (
    <motion.polyline points={pts} fill="none" stroke={color} strokeWidth="0.6"
      initial={{ pathLength: 0, opacity: 0 }} animate={{ pathLength: 1, opacity: 1 }}
      transition={{ duration: 2.4, delay, ease: 'easeInOut' as const }} />
  );
}

// ─── Waveform divider (no content) ───────────────────────────────────────────
function WaveDivider({ flip = false }: { flip?: boolean }) {
  const pts = useMemo(() => Array.from({ length: 80 }, (_, i) => {
    const x = (i / 79) * 100;
    const y = 50 + Math.sin((i / 79) * Math.PI * 10) * 22 * Math.sin((i / 79) * Math.PI);
    return `${x},${y}`;
  }).join(' '), []);
  return (
    <div className="w-full overflow-hidden" style={{ height: '40px', transform: flip ? 'scaleY(-1)' : 'none' }}>
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="w-full h-full">
        <polyline points={pts} fill="none" stroke="hsl(var(--primary) / 0.18)" strokeWidth="0.7" />
      </svg>
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function SolutionsPage() {
  const [activeSector, setActiveSector] = useState(0);
  const heroRef = useRef<HTMLDivElement>(null);
  const sectorsRef = useRef<HTMLDivElement>(null);
  const overviewRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const heroInView = useInView(heroRef, { once: true });
  const sectorsInView = useInView(sectorsRef, { once: true, margin: '-80px' });
  const ctaInView = useInView(ctaRef, { once: true, margin: '-80px' });
  const location = useLocation();
  const isAlias = location.pathname === '/solutions';



  // /solutions is a noindex alias of /spaces.
  // When rendered at that URL, emit only the bare minimum head tags so the
  // SEO checker sees a complete, self-consistent page at /solutions — but
  // with noindex so crawlers never index it. All canonical SEO equity stays
  // on /spaces.
  const canonicalUrl = isAlias ? `${site}/solutions` : `${site}/spaces`;
  const pageTitle = 'IP PA Systems for Airports, Rail, Retail & Industrial — WAVMerlaud';
  const pageDesc = 'WAVMerlaud IP public address and EN54-16 voice alarm solutions for airports, rail stations, retail malls, supermarkets, stadia, industrial facilities, and commercial buildings.';
  const ogImage = `${site}/og-image.png`;

  return (
    <>
      <Helmet>
        <title>{pageTitle}</title>
        <meta name="description" content={pageDesc} />
        <link rel="canonical" href={canonicalUrl} />
        {isAlias && <meta name="robots" content="noindex, follow" />}
        <meta name="keywords" content="airport PA system, rail station public address, retail PA system, industrial PA system, stadium voice alarm, EN54-16 voice alarm sectors, IP PA solutions" />
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={pageDesc} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={canonicalUrl} />
        <meta property="og:image" content={ogImage} />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:locale" content="en_GB" />
        <meta property="og:site_name" content="WAVMerlaud" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={pageTitle} />
        <meta name="twitter:description" content={pageDesc} />
        <meta name="twitter:image" content={ogImage} />
        <script type="application/ld+json">{JSON.stringify({
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'WebPage',
              '@id': `${canonicalUrl}#webpage`,
              name: pageTitle,
              url: canonicalUrl,
              description: pageDesc,
              isPartOf: { '@id': `${site}/#website` },
              about: { '@id': `${site}/#organization` },
              datePublished: '2026-09-18',
              dateModified: '2026-10-09',
              speakable: { '@type': 'SpeakableSpecification', cssSelector: ['h1', 'h2'] }
            },
            {
              '@type': 'ItemList',
              '@id': `${site}/spaces#sectors`,
              name: 'WAVMerlaud IP PA Sector Solutions',
              description: 'EN54-16 certified IP public address solutions for transport, retail, supermarkets, stadia, education, and industrial sectors.',
              itemListElement: solutions.sectors.map((s, i) => ({
                '@type': 'ListItem',
                position: i + 1,
                name: `${s.name} IP PA System`,
                description: s.description,
                url: `${site}/spaces#${s.slug}`,
              })),
            },
            {
              '@type': 'Service',
              '@id': `${site}/spaces#service`,
              name: 'WAVMerlaud IP Public Address System',
              serviceType: 'IP Public Address and Voice Alarm System',
              provider: { '@id': `${site}/#organization` },
              areaServed: 'Worldwide',
              description: 'EN54-16 certified IP PA and voice alarm system for commercial and industrial buildings. Covers transport hubs, retail, stadia, education, healthcare, and industrial sectors.',
              hasOfferCatalog: {
                '@type': 'OfferCatalog',
                name: 'IP PA Sector Solutions',
                itemListElement: solutions.sectors.map((s) => ({
                  '@type': 'Offer',
                  itemOffered: {
                    '@type': 'Service',
                    name: `${s.name} IP PA System`,
                    description: s.description
                  }
                }))
              }
            },
            {
              '@type': 'BreadcrumbList',
              itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'Home', item: `${site}/` },
                { '@type': 'ListItem', position: 2, name: isAlias ? 'Solutions' : 'Spaces', item: canonicalUrl },
              ],
            }
          ],
        }).replace(/</g, '\\u003c')}</script>
      </Helmet>

      <main className="overflow-x-hidden">
        {/* ── HERO ─────────────────────────────────────────────────────────── */}
        <section
          ref={heroRef}
          className="relative overflow-hidden pt-[94px] pb-20 lg:pt-[116px] lg:pb-32 min-h-[420px] lg:min-h-[480px] flex items-center"
        >
          {/* Full-bleed background photo */}
          <img
            src="/airo-assets/images/pages/spaces/hero"
            alt="Passengers in a busy airport terminal"
            className="absolute inset-0 w-full h-full object-cover object-center"
            loading="eager"
            fetchPriority="high"
            decoding="async"
            width={1920}
            height={1080}
          />

          {/* Mobile: full dark veil for readability */}
          <div className="absolute inset-0 pointer-events-none lg:hidden"
            style={{ background: 'hsl(var(--background) / 0.88)' }} />
          {/* Dark wash — solid over left ~50% where text sits, fades to transparent on the right */}
          <div className="absolute inset-0 pointer-events-none hidden lg:block" style={{
            background: 'linear-gradient(to right, hsl(var(--background)) 0%, hsl(var(--background)) 42%, hsl(var(--background) / 0.90) 54%, hsl(var(--background) / 0.55) 68%, hsl(var(--background) / 0.10) 84%, transparent 100%)'
          }} />
          {/* Bottom fade so the section blends into the next */}
          <div className="absolute inset-x-0 bottom-0 h-24 pointer-events-none" style={{
            background: 'linear-gradient(to top, hsl(var(--background)), transparent)'
          }} />

          <div className="relative w-full max-w-7xl mx-auto px-6 lg:px-8">
            <motion.div
              variants={stagger}
              initial="hidden"
              animate={heroInView ? 'visible' : 'hidden'}
              className="flex flex-col gap-7 w-full max-w-full lg:max-w-[42%]"
            >
              <motion.div variants={fadeUp} className="flex items-center gap-3">
                <div className="w-8 h-px" style={{ background: 'hsl(var(--primary))' }} />
                <span className="text-xs font-semibold tracking-widest uppercase" style={{ color: 'hsl(var(--primary))' }}>
                  {solutions.hero.eyebrow}
                </span>
              </motion.div>
              <motion.h1 variants={fadeUp}
                className="text-4xl md:text-5xl xl:text-6xl font-black leading-[1.05]"
                style={{ fontFamily: 'var(--font-heading)', color: 'hsl(var(--foreground))' }}>
                {solutions.hero.headline}
              </motion.h1>
              <motion.p variants={fadeUp} className="text-base lg:text-lg leading-relaxed"
                style={{ color: 'hsl(var(--muted-foreground))' }}>
                {solutions.hero.body}
              </motion.p>

              {/* Sector quick-jump pills */}
              <motion.div variants={fadeUp} className="flex flex-wrap gap-2 pt-1">
                {solutions.sectors.map((s, i) => (
                  <button key={s.id}
                    onClick={() => {
                      setActiveSector(i);
                      document.getElementById('sectors')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    }}
                    className="flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold transition-all duration-200"
                    style={{ background: 'hsl(var(--card) / 0.85)', border: '1px solid hsl(var(--primary) / 0.35)', color: 'hsl(var(--foreground))' }}
                    onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = 'hsl(var(--primary) / 0.7)'; (e.currentTarget as HTMLElement).style.background = 'hsl(var(--primary) / 0.15)'; }}
                    onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = 'hsl(var(--primary) / 0.35)'; (e.currentTarget as HTMLElement).style.background = 'hsl(var(--card) / 0.85)'; }}>
                    <span style={{ color: 'hsl(var(--primary))' }}>{SECTOR_ICONS[s.slug]}</span>
                    <span>{s.name}</span>
                  </button>
                ))}
              </motion.div>
            </motion.div>
          </div>
        </section>

        <WaveDivider />

        {/* ── SECTOR EXPLORER ──────────────────────────────────────────────── */}
        <section id="sectors" ref={sectorsRef} className="py-24 lg:py-32" style={{ background: 'hsl(var(--muted))' }}>
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <motion.div variants={stagger} initial="hidden" animate={sectorsInView ? 'visible' : 'hidden'} className="flex flex-col gap-12">

              <motion.div variants={fadeUp} className="flex flex-col gap-4 max-w-2xl">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-px" style={{ background: 'hsl(var(--primary))' }} />
                  <span className="text-xs font-semibold tracking-widest uppercase" style={{ color: 'hsl(var(--primary))' }}>
                    Sector solutions
                  </span>
                </div>
                <h2 className="text-3xl md:text-4xl font-black"
                  style={{ fontFamily: 'var(--font-heading)', color: 'hsl(var(--foreground))' }}>
                  Built for your environment
                </h2>
              </motion.div>

              <motion.div variants={fadeUp} className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">

                {/* Left — sector tab list (5 cols) */}
                <div className="lg:col-span-5 flex flex-col gap-1.5 lg:sticky lg:top-28">
                  {solutions.sectors.map((s, i) => {
                    const isActive = activeSector === i;
                    return (
                      <button key={s.id}
                        onClick={() => setActiveSector(i)}
                        className="relative flex items-center gap-4 px-5 py-4 rounded-xl text-left transition-all duration-200 w-full group"
                        style={{
                          background: isActive ? 'hsl(var(--card))' : 'transparent',
                          border: `1px solid ${isActive ? 'hsl(var(--primary) / 0.5)' : 'hsl(var(--border))'}`,
                          boxShadow: isActive ? '0 2px 12px hsl(var(--primary) / 0.08)' : 'none',
                        }}>
                        {/* Active left accent bar */}
                        {isActive && (
                          <motion.div layoutId="sector-indicator"
                            className="absolute left-0 top-4 bottom-4 w-[3px] rounded-full"
                            style={{ background: 'hsl(var(--primary))' }} />
                        )}
                        {/* Icon */}
                        <div className="shrink-0 w-10 h-10 rounded-lg flex items-center justify-center transition-colors duration-200"
                          style={{
                            background: isActive ? 'hsl(var(--primary) / 0.15)' : 'hsl(var(--muted) / 0.6)',
                            color: isActive ? 'hsl(var(--primary))' : 'hsl(var(--muted-foreground))',
                            border: `1px solid ${isActive ? 'hsl(var(--primary) / 0.35)' : 'hsl(var(--border))'}`,
                          }}>
                          {SECTOR_ICONS[s.slug]}
                        </div>
                        {/* Label */}
                        <div className="flex-1 min-w-0">
                          <div className="text-sm font-bold leading-tight"
                            style={{ color: isActive ? 'hsl(var(--foreground))' : 'hsl(var(--muted-foreground))', fontFamily: 'var(--font-heading)' }}>
                            {s.name}
                          </div>
                          <div className="text-xs mt-0.5 leading-snug line-clamp-1" style={{ color: 'hsl(var(--muted-foreground))' }}>
                            {s.tagline}
                          </div>
                        </div>
                        {/* Chevron */}
                        <svg viewBox="0 0 16 16" fill="none" className="shrink-0 w-4 h-4 transition-opacity duration-200"
                          style={{ opacity: isActive ? 1 : 0, color: 'hsl(var(--primary))' }} aria-hidden="true">
                          <path d="M6 4l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </button>
                    );
                  })}
                </div>

                {/* Right — active sector detail panel (7 cols) */}
                <div className="lg:col-span-7">
                  {solutions.sectors.map((s, i) => (
                    <div key={s.id} style={{ display: activeSector === i ? 'flex' : 'none', flexDirection: 'column', gap: '1.75rem' }}>

                      {/* Hero media */}
                      <div className="relative rounded-2xl overflow-hidden" style={{ aspectRatio: '16/8' }}>
                        {SECTOR_VIDEO_SLUGS.has(s.slug) ? (
                          <video
                            src={`/airo-assets/videos/pages/solutions/${s.slug}`}
                            className="w-full h-full object-cover"
                            autoPlay muted loop playsInline
                          />
                        ) : (
                          <img
                            src={SECTOR_IMAGE_SLOTS[s.slug] ?? '/airo-assets/images/pages/solutions/stadia'}
                            alt={s.name}
                            className="w-full h-full object-cover"
                            loading="lazy"
                            decoding="async"
                            width={800}
                            height={450}
                          />
                        )}
                        {/* Bottom gradient for text legibility */}
                        <div className="absolute inset-0 pointer-events-none"
                          style={{ background: 'linear-gradient(to top, hsl(var(--background) / 0.75) 0%, transparent 55%)' }} />
                        {/* Sector badge — top left */}
                        <div className="absolute top-4 left-4">
                          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full"
                            style={{ background: 'hsl(var(--background) / 0.75)', border: '1px solid hsl(var(--primary) / 0.45)', backdropFilter: 'blur(10px)' }}>
                            <span style={{ color: 'hsl(var(--primary))' }}>{SECTOR_ICONS[s.slug]}</span>
                            <span className="text-xs font-bold" style={{ color: 'hsl(var(--foreground))' }}>{s.name}</span>
                          </div>
                        </div>
                        {/* Large ghost number — bottom right */}
                        <div className="absolute bottom-3 right-5 text-7xl font-black leading-none select-none pointer-events-none"
                          style={{ fontFamily: 'var(--font-heading)', color: 'hsl(var(--foreground) / 0.07)' }}>
                          {s.number}
                        </div>
                      </div>

                      {/* Headline + body */}
                      <div className="flex flex-col gap-3">
                        <h3 className="text-2xl md:text-3xl font-black leading-tight"
                          style={{ fontFamily: 'var(--font-heading)', color: 'hsl(var(--foreground))' }}>
                          {s.tagline}
                        </h3>
                        <p className="text-sm leading-relaxed" style={{ color: 'hsl(var(--muted-foreground))' }}>
                          {s.description}
                        </p>
                      </div>

                      {/* Outcome stats — 3 equal columns (stacks to 1 on small mobile) */}
                      <div className="grid grid-cols-1 min-[380px]:grid-cols-3 gap-3">
                        {s.outcomes.map((outcome) => (
                          <div key={outcome.id} className="flex flex-col gap-1 p-4 rounded-xl"
                            style={{ background: 'hsl(var(--card))', border: '1px solid hsl(var(--primary) / 0.18)' }}>
                            <span className="text-xl font-black leading-none tabular-nums"
                              style={{ fontFamily: 'var(--font-heading)', color: 'hsl(var(--accent))' }}>
                              {outcome.stat}
                            </span>
                            <span className="text-xs leading-snug" style={{ color: 'hsl(var(--muted-foreground))' }}>
                              {outcome.label}
                            </span>
                          </div>
                        ))}
                      </div>

                      {/* Challenge callout */}
                      <div className="flex items-start gap-4 p-4 rounded-xl"
                        style={{ background: 'hsl(var(--accent) / 0.07)', border: '1px solid hsl(var(--accent) / 0.22)' }}>
                        <div className="shrink-0 w-7 h-7 rounded-md flex items-center justify-center mt-0.5"
                          style={{ background: 'hsl(var(--accent) / 0.15)', border: '1px solid hsl(var(--accent) / 0.3)' }}>
                          <svg viewBox="0 0 16 16" fill="none" className="w-3.5 h-3.5" aria-hidden="true">
                            <path d="M8 2v5m0 3v1" stroke="hsl(var(--accent))" strokeWidth="1.8" strokeLinecap="round" />
                            <circle cx="8" cy="8" r="6" stroke="hsl(var(--accent))" strokeWidth="1.4" />
                          </svg>
                        </div>
                        <div>
                          <div className="text-xs font-bold uppercase tracking-widest mb-1" style={{ color: 'hsl(var(--accent))' }}>
                            The challenge
                          </div>
                          <p className="text-sm leading-relaxed" style={{ color: 'hsl(var(--muted-foreground))' }}>
                            {s.challenge}
                          </p>
                        </div>
                      </div>

                      {/* Feature grid — 2 columns */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {s.features.map((feature) => (
                          <div key={feature.id} className="flex flex-col gap-2 p-4 rounded-xl"
                            style={{ background: 'hsl(var(--card))', border: '1px solid hsl(var(--border))' }}>
                            <div className="flex items-center gap-2">
                              <div className="shrink-0 w-1.5 h-1.5 rounded-full" style={{ background: 'hsl(var(--primary))' }} />
                              <h4 className="text-sm font-bold"
                                style={{ fontFamily: 'var(--font-heading)', color: 'hsl(var(--foreground))' }}>
                                {feature.title}
                              </h4>
                            </div>
                            <p className="text-xs leading-relaxed" style={{ color: 'hsl(var(--muted-foreground))' }}>
                              {feature.body}
                            </p>
                          </div>
                        ))}
                      </div>

                      {/* CTA row */}
                      <div className="flex flex-wrap gap-3 pt-1">
                        <Link to="/contact"
                          className="inline-flex items-center gap-2 px-6 py-3 rounded-lg text-sm font-bold transition-all duration-200"
                          style={{ background: 'hsl(var(--primary))', color: 'hsl(var(--primary-foreground))' }}
                          onMouseEnter={e => { (e.currentTarget as HTMLElement).style.filter = 'brightness(0.88)'; }}
                          onMouseLeave={e => { (e.currentTarget as HTMLElement).style.filter = 'none'; }}>
                          Book a site assessment
                        </Link>
                        <Link to="/technology"
                          className="inline-flex items-center gap-2 px-6 py-3 rounded-lg text-sm font-semibold transition-all duration-200"
                          style={{ border: '1px solid hsl(var(--primary) / 0.4)', color: 'hsl(var(--foreground))' }}
                          onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = 'hsl(var(--primary) / 0.1)'; (e.currentTarget as HTMLElement).style.borderColor = 'hsl(var(--primary) / 0.7)'; }}
                          onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = 'transparent'; (e.currentTarget as HTMLElement).style.borderColor = 'hsl(var(--primary) / 0.4)'; }}>
                          View the technology
                          <svg viewBox="0 0 16 16" fill="none" className="w-3.5 h-3.5" aria-hidden="true">
                            <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        </Link>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            </motion.div>
          </div>
        </section>

        <WaveDivider flip />

        {/* ── ALL SECTORS OVERVIEW GRID ────────────────────────────────────── */}
        <section ref={overviewRef} className="py-20" style={{ background: 'hsl(var(--background))' }}>
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {solutions.sectors.map((s, i) => (
                <motion.button key={s.id}
                  onClick={() => {
                    setActiveSector(i);
                    document.getElementById('sectors')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  }}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.07 }}
                  whileHover={{ y: -4 } as any}
                  className="relative flex flex-col overflow-hidden rounded-xl text-left group"
                  style={{ border: '1px solid hsl(var(--border))' }}>
                  <div className="relative overflow-hidden" style={{ aspectRatio: '16/9' }}>
                    {SECTOR_VIDEO_SLUGS.has(s.slug) ? (
                      <video
                        src={`/airo-assets/videos/pages/solutions/${s.slug}`}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        autoPlay muted loop playsInline
                      />
                    ) : (
                      <img
                        src={SECTOR_IMAGE_SLOTS[s.slug] ?? '/airo-assets/images/pages/solutions/stadia'}
                        alt=""
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        loading="lazy"
                      />
                    )}
                    <div className="absolute inset-0 pointer-events-none"
                      style={{ background: 'linear-gradient(to top, hsl(var(--background) / 0.85) 0%, transparent 60%)' }} />
                    <div className="absolute top-3 left-3 text-xs font-mono font-bold px-2 py-1 rounded"
                      style={{ background: 'hsl(var(--primary) / 0.15)', color: 'hsl(var(--primary))', border: '1px solid hsl(var(--primary) / 0.3)', backdropFilter: 'blur(6px)' }}>
                      {s.number}
                    </div>
                  </div>
                  <div className="flex flex-col gap-2 p-5" style={{ background: 'hsl(var(--card))' }}>
                    <div className="flex items-center gap-2">
                      <span style={{ color: 'hsl(var(--primary))' }}>{SECTOR_ICONS[s.slug]}</span>
                      <h3 className="text-base font-bold"
                        style={{ fontFamily: 'var(--font-heading)', color: 'hsl(var(--foreground))' }}>
                        {s.name}
                      </h3>
                    </div>
                    <p className="text-xs leading-relaxed" style={{ color: 'hsl(var(--muted-foreground))' }}>
                      {s.tagline}
                    </p>
                    <div className="flex items-center gap-1.5 mt-1" style={{ color: 'hsl(var(--primary))' }}>
                      <span className="text-xs font-semibold">Explore</span>
                      <svg viewBox="0 0 16 16" fill="none" className="w-3 h-3" aria-hidden="true">
                        <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </div>
                  </div>
                </motion.button>
              ))}
            </div>
          </div>
        </section>

        {/* ── CTA BAND ─────────────────────────────────────────────────────── */}
        <section ref={ctaRef} className="relative py-24 overflow-hidden" style={{ background: 'hsl(var(--card))' }}>
          <div className="absolute inset-0 pointer-events-none" style={{
            background: 'radial-gradient(ellipse 70% 70% at 50% 50%, hsl(var(--primary) / 0.08) 0%, transparent 70%)',
          }} />
          <div className="absolute inset-0 pointer-events-none" style={{
            backgroundImage: `linear-gradient(hsl(var(--primary) / 0.04) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--primary) / 0.04) 1px, transparent 1px)`,
            backgroundSize: '40px 40px',
          }} />
          <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-15">
            <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="w-full h-full">
              <SignalWave color="hsl(var(--primary) / 0.5)" delay={0} amplitude={0.5} />
            </svg>
          </div>
          <motion.div variants={stagger} initial="hidden" animate={ctaInView ? 'visible' : 'hidden'}
            className="relative max-w-7xl mx-auto px-6 lg:px-8 text-center flex flex-col items-center gap-8">
            <motion.h2 variants={fadeUp} className="text-3xl md:text-4xl font-black"
              style={{ fontFamily: 'var(--font-heading)', color: 'hsl(var(--foreground))' }}>
              {solutions.cta.headline}
            </motion.h2>
            <motion.p variants={fadeUp} className="text-base leading-relaxed max-w-xl"
              style={{ color: 'hsl(var(--muted-foreground))' }}>
              {solutions.cta.body}
            </motion.p>
            <motion.div variants={fadeUp} className="flex flex-col sm:flex-row gap-4">
              <Link to="/contact"
                className="inline-flex items-center justify-center px-8 py-4 text-sm font-bold rounded-lg transition-all duration-200"
                style={{ background: 'hsl(var(--accent))', color: 'hsl(var(--accent-foreground))' }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.filter = 'brightness(0.88)'; }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.filter = 'none'; }}>
                {solutions.cta.primary}
              </Link>
            </motion.div>
          </motion.div>
        </section>
      </main>
    </>
  );
}
