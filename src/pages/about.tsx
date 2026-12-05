import { useRef, useState } from 'react';
import { Link } from 'react-router';
import { Helmet } from '@dr.pogodin/react-helmet';
import { motion, useInView } from 'motion/react';
import { about } from 'virtual:content';

const site = 'https://wavmerlaud.com';

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: 'easeOut' as const } }
};
const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.09 } } };

// ─── Waveform divider ─────────────────────────────────────────────────────────
function WaveDivider({ flip = false }: {flip?: boolean;}) {
  const pts = Array.from({ length: 80 }, (_, i) => {
    const x = i / 79 * 100;
    const y = 50 + Math.sin(i / 79 * Math.PI * 10) * 22 * Math.sin(i / 79 * Math.PI);
    return `${x},${y}`;
  }).join(' ');
  return (
    <div className="w-full overflow-hidden" style={{ height: '40px', transform: flip ? 'scaleY(-1)' : 'none' }}>
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="w-full h-full">
        <polyline points={pts} fill="none" stroke="hsl(var(--primary) / 0.18)" strokeWidth="0.7" />
      </svg>
    </div>);

}

// ─── Signal wave bg ───────────────────────────────────────────────────────────
function SignalWave({ color, delay = 0, amplitude = 1 }: {color: string;delay?: number;amplitude?: number;}) {
  const pts = Array.from({ length: 120 }, (_, i) => {
    const x = i / 119 * 100;
    const y = 50 + Math.sin(i / 119 * Math.PI * 10) * 28 * amplitude * Math.sin(i / 119 * Math.PI);
    return `${x},${y}`;
  }).join(' ');
  return (
    <motion.polyline points={pts} fill="none" stroke={color} strokeWidth="0.6"
    initial={{ pathLength: 0, opacity: 0 }} animate={{ pathLength: 1, opacity: 1 }}
    transition={{ duration: 2.4, delay, ease: 'easeInOut' as const }} />);

}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function AboutPage() {
  const heroRef = useRef<HTMLDivElement>(null);
  const partnersRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<HTMLDivElement>(null);
  const valuesRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const heroInView = useInView(heroRef, { once: true });
  const partnersInView = useInView(partnersRef, { once: true, margin: '-80px' });
  const timelineInView = useInView(timelineRef, { once: true, margin: '-80px' });
  const valuesInView = useInView(valuesRef, { once: true, margin: '-80px' });
  const ctaInView = useInView(ctaRef, { once: true, margin: '-80px' });

  const [activePartner, setActivePartner] = useState(0);
  const url = `${site}/about`;

  return (
    <>
      <Helmet>
        <title>About WAVMerlaud — 100 Years of PA Engineering, EN54-16 Certified IP Audio OS</title>
        <meta name="description" content="WAVMerlaud combines WAV software with Merlaud hardware (founded 1923, Bordeaux). EN54-16 and EN54-24 certified IP public address and voice alarm platform. Deployed at Changi Airport T3, SNCF, RATP, and PT Kereta Api Indonesia." />
        <link rel="canonical" href={url} />
        <meta name="keywords" content="WAVMerlaud about, Merlaud history, IP PA manufacturer, EN54-16 certified company, voice alarm system manufacturer, WAVHub, PA engineering heritage" />
        <meta property="og:title" content="About WAVMerlaud — 100 Years of PA Engineering, EN54-16 Certified IP Audio OS" />
        <meta property="og:description" content="WAVMerlaud combines WAV software with Merlaud hardware (founded 1923). EN54-16 and EN54-24 certified IP public address and voice alarm platform deployed at Changi Airport T3, SNCF, RATP." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={url} />
        <meta property="og:image" content={`${site}/og-image.png`} />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:image:alt" content="About WAVMerlaud — 100 Years of PA Engineering" />
        <meta property="og:locale" content="en_GB" />
        <meta property="og:site_name" content="WAVMerlaud" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="About WAVMerlaud — 100 Years of PA Engineering, EN54-16 Certified IP Audio OS" />
        <meta name="twitter:description" content="WAVMerlaud combines WAV software with Merlaud hardware (founded 1923). EN54-16 and EN54-24 certified IP public address and voice alarm platform." />
        <meta name="twitter:image" content={`${site}/og-image.png`} />
        <script type="application/ld+json">{JSON.stringify({
            '@context': 'https://schema.org',
            '@graph': [
            {
              '@type': 'AboutPage',
              '@id': `${url}#webpage`,
              url,
              name: 'About WAVMerlaud — 100 Years of PA Engineering, EN54-16 Certified IP Audio OS',
              description: 'WAVMerlaud combines WAV software with Merlaud hardware (founded 1923, Bordeaux). EN54-16 and EN54-24 certified IP public address and voice alarm platform.',
              isPartOf: { '@id': `${site}/#website` },
              about: { '@id': `${site}/#organization` },
              datePublished: '2026-09-18',
              dateModified: '2026-09-29',
              speakable: { '@type': 'SpeakableSpecification', cssSelector: ['h1', 'h2'] },
              mainEntity: {
                '@type': 'Organization',
                '@id': `${site}/#organization`,
                name: 'WAVMerlaud',
                foundingDate: '2025',
                description: 'WAVMerlaud delivers IP-native Public Address technology for mission-critical environments, built on 123 years of combined PA engineering experience.',
                knowsAbout: [
                  'IP Public Address Systems',
                  'Voice Alarm and Emergency Evacuation',
                  'EN54 Standards Compliance',
                  'IP Audio Network Architecture',
                  'Building Systems Integration'
                ],
                subOrganization: [
                  {
                    '@type': 'Organization',
                    name: 'Merlaud',
                    foundingDate: '1923',
                    foundingLocation: { '@type': 'Place', name: 'Bordeaux, France' },
                    description: 'Precision audio hardware manufacturer founded in 1923. Produces EN54-24 certified loudspeakers and amplifiers for public address and voice alarm systems.'
                  },
                  {
                    '@type': 'Organization',
                    name: 'WAV',
                    description: 'Software and network management platform. Develops WAVHub, the browser-based management layer for the WAVMerlaud Audio OS.'
                  }
                ]
              }
            },
            {
              '@type': 'BreadcrumbList',
              itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'Home', item: `${site}/` },
                { '@type': 'ListItem', position: 2, name: 'About', item: url }
              ]
            }
          ]
          }).replace(/</g, '\\u003c')}</script>
      </Helmet>

      <main className="overflow-x-hidden">
        {/* ── HERO ─────────────────────────────────────────────────────────── */}
        <section
          ref={heroRef}
          className="relative overflow-hidden"
          style={{ background: 'hsl(var(--background))' }}>
          
          {/* Background image with overlay */}
          <div className="absolute inset-0">
            <img
              src="/airo-assets/images/pages/about/partnership"
              alt=""
              className="w-full h-full object-cover"
              loading="eager"
              fetchPriority="high"
              decoding="async"
              width={1920}
              height={1080} />
            {/* Stronger overlay so text is always readable */}
            <div className="absolute inset-0" style={{
              background: 'linear-gradient(to bottom, hsl(var(--background) / 0.92) 0%, hsl(var(--background) / 0.80) 40%, hsl(var(--background) / 0.96) 100%)'
            }} />
          </div>
          {/* Grid overlay */}
          <div className="absolute inset-0 pointer-events-none" style={{
            backgroundImage: `linear-gradient(hsl(var(--primary) / 0.04) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--primary) / 0.04) 1px, transparent 1px)`,
            backgroundSize: '60px 60px'
          }} />
          {/* Animated waveforms */}
          <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-20">
            <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 w-full h-full">
              <SignalWave color="hsl(var(--primary) / 0.5)" delay={0} amplitude={0.4} />
              <SignalWave color="hsl(var(--accent) / 0.3)" delay={0.8} amplitude={0.25} />
            </svg>
          </div>

          <div className="relative max-w-7xl mx-auto px-6 lg:px-8 py-28 lg:py-36">
            <motion.div
              variants={stagger}
              initial="hidden"
              animate={heroInView ? 'visible' : 'hidden'}
              className="flex flex-col items-center text-center gap-8 max-w-3xl mx-auto">
              
              <motion.div variants={fadeUp} className="flex items-center gap-3">
                <div className="w-8 h-px" style={{ background: 'hsl(var(--primary))' }} />
                <span className="text-xs font-semibold tracking-widest uppercase" style={{ color: 'hsl(var(--primary))' }}>
                  {about.hero.eyebrow}
                </span>
                <div className="w-8 h-px" style={{ background: 'hsl(var(--primary))' }} />
              </motion.div>

              <motion.h1 variants={fadeUp}
              className="text-4xl md:text-5xl xl:text-6xl font-black leading-[1.05]"
              style={{ fontFamily: 'var(--font-heading)', color: 'hsl(var(--foreground))' }}>
                {about.hero.headline}
              </motion.h1>

              <motion.p variants={fadeUp}
              className="text-base lg:text-lg leading-relaxed"
              style={{ color: 'hsl(var(--muted-foreground))' }}>
                {about.hero.body}
              </motion.p>

              {/* Three-fact stat band */}
              <motion.div variants={fadeUp}
              className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-2 w-full">
                {[
                  { figure: '1923', label: 'Merlaud founded', sub: 'Bordeaux, France' },
                  { figure: '12,000', label: 'Loudspeakers at Changi T3', sub: 'Singapore' },
                  { figure: '2018', label: 'First IP deployment', sub: 'PT Kereta Api Indonesia' },
                ].map((item) => (
                  <div key={item.figure}
                    className="flex flex-col gap-2 px-6 py-5 rounded-2xl text-center"
                    style={{ background: 'hsl(var(--card) / 0.85)', border: '1px solid hsl(var(--primary) / 0.25)', backdropFilter: 'blur(12px)' }}>
                    <div className="text-3xl font-black tabular-nums leading-none"
                      style={{ fontFamily: 'var(--font-heading)', color: 'hsl(var(--accent))' }}>
                      {item.figure}
                    </div>
                    <div className="text-sm font-semibold leading-snug" style={{ color: 'hsl(var(--foreground))' }}>
                      {item.label}
                    </div>
                    <div className="text-xs" style={{ color: 'hsl(var(--muted-foreground))' }}>
                      {item.sub}
                    </div>
                  </div>
                ))}
              </motion.div>
            </motion.div>
          </div>
        </section>

        <WaveDivider />

        {/* ── PARTNER DEEP-DIVE ─────────────────────────────────────────────── */}
        <section ref={partnersRef} className="py-24 lg:py-32" style={{ background: 'hsl(var(--muted))' }}>
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <motion.div variants={stagger} initial="hidden" animate={partnersInView ? 'visible' : 'hidden'} className="flex flex-col gap-12">

              <motion.div variants={fadeUp} className="flex flex-col gap-4 max-w-2xl">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-px" style={{ background: 'hsl(var(--primary))' }} />
                  <span className="text-xs font-semibold tracking-widest uppercase" style={{ color: 'hsl(var(--primary))' }}>
                    The partnership
                  </span>
                </div>
                <h2 className="text-3xl md:text-4xl font-black"
                style={{ fontFamily: 'var(--font-heading)', color: 'hsl(var(--foreground))' }}>
                  Best-in-class, by design
                </h2>
              </motion.div>

              {/* Partner toggle tabs */}
              <motion.div variants={fadeUp} className="flex flex-wrap gap-2 p-1 rounded-xl w-full sm:w-fit max-w-full"
              style={{ background: 'hsl(var(--card))', border: '1px solid hsl(var(--border))' }}>
                {about.partners.map((p, i) =>
                <button key={p.id}
                onClick={() => setActivePartner(i)}
                className="relative flex-1 sm:flex-none px-5 sm:px-8 py-3 rounded-lg text-sm font-bold transition-all duration-200"
                style={{
                  background: activePartner === i ?
                  p.accentColor === 'primary' ? 'hsl(var(--primary))' : 'hsl(var(--accent))' :
                  'transparent',
                  color: activePartner === i ?
                  'hsl(var(--primary-foreground))' :
                  'hsl(var(--muted-foreground))',
                  fontFamily: 'var(--font-heading)'
                }}>
                    {p.name}
                  </button>
                )}
              </motion.div>

              {/* Partner panels — CSS visibility */}
              {about.partners.map((p, i) => {
                const isTeal = p.accentColor === 'primary';
                const accentVar = isTeal ? 'var(--primary)' : 'var(--accent)';
                return (
                  <div key={p.id} className="grid grid-cols-1 lg:grid-cols-2 gap-8"
                  style={{ display: activePartner === i ? undefined : 'none' }}>

                    {/* Left — identity */}
                    <div className="flex flex-col gap-6">
                      {/* Brand badge */}
                      <div className="flex items-center gap-4">
                        <div className="w-14 h-14 rounded-2xl flex items-center justify-center shrink-0"
                        style={{ background: `hsl(${accentVar} / 0.12)`, border: `1px solid hsl(${accentVar} / 0.35)` }}>
                          <span className="text-xl font-black" style={{ fontFamily: 'var(--font-heading)', color: `hsl(${accentVar})` }}>
                            {p.name.slice(0, 1)}
                          </span>
                        </div>
                        <div>
                          <div className="text-2xl font-black" style={{ fontFamily: 'var(--font-heading)', color: 'hsl(var(--foreground))' }}>
                            {p.name}
                          </div>
                          <div className="text-xs font-mono mt-0.5" style={{ color: `hsl(${accentVar})` }}>
                            {p.founded}
                          </div>
                        </div>
                      </div>

                      {/* Tagline */}
                      <div className="text-lg font-semibold leading-snug" style={{ color: `hsl(${accentVar})`, fontFamily: 'var(--font-heading)' }}>
                        {p.tagline}
                      </div>

                      {/* Description */}
                      <p className="text-base leading-relaxed" style={{ color: 'hsl(var(--muted-foreground))' }}>
                        {p.description}
                      </p>

                      {/* Decorative line */}
                      <div className="h-px w-24" style={{ background: `hsl(${accentVar} / 0.4)` }} />
                    </div>

                    {/* Right — strengths grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {p.strengths.map((s) =>
                      <div key={s.id} className="flex flex-col gap-2.5 p-5 rounded-xl"
                      style={{ background: 'hsl(var(--card))', border: `1px solid hsl(${accentVar} / 0.18)` }}>
                          <div className="flex items-center gap-2.5">
                            <div className="shrink-0 w-2 h-2 rounded-full" style={{ background: `hsl(${accentVar})` }} />
                            <h3 className="text-sm font-bold" style={{ fontFamily: 'var(--font-heading)', color: 'hsl(var(--foreground))' }}>
                              {s.title}
                            </h3>
                          </div>
                          <p className="text-sm leading-relaxed" style={{ color: 'hsl(var(--muted-foreground))' }}>
                            {s.body}
                          </p>
                        </div>
                      )}
                    </div>
                  </div>);

              })}
            </motion.div>
          </div>
        </section>

        <WaveDivider flip />

        {/* ── FACT BAND ─────────────────────────────────────────────────────── */}
        <section className="py-20" style={{ background: 'hsl(var(--background))' }}>
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <motion.div
                initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                className="flex flex-col items-center gap-3 p-8 rounded-2xl text-center"
                style={{ background: 'hsl(var(--card))', border: '1px solid hsl(var(--primary) / 0.25)' }}>
                <div className="text-5xl font-black tabular-nums" style={{ fontFamily: 'var(--font-heading)', color: 'hsl(var(--primary))' }}>
                  1923
                </div>
                <div className="text-sm font-semibold" style={{ color: 'hsl(var(--foreground))' }}>Merlaud founded, Bordeaux</div>
                <div className="text-xs" style={{ color: 'hsl(var(--muted-foreground))' }}>Loudspeakers and amplifiers</div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }}
                className="flex flex-col items-center gap-3 p-8 rounded-2xl text-center relative overflow-hidden"
                style={{ background: 'hsl(var(--card))', border: '1px solid hsl(var(--accent) / 0.35)' }}>
                <div className="absolute inset-0 pointer-events-none" style={{
                  background: 'radial-gradient(ellipse 80% 80% at 50% 50%, hsl(var(--accent) / 0.08) 0%, transparent 70%)'
                }} />
                <div className="relative text-5xl font-black tabular-nums" style={{ fontFamily: 'var(--font-heading)', color: 'hsl(var(--accent))' }}>
                  12,000
                </div>
                <div className="relative text-sm font-bold" style={{ color: 'hsl(var(--foreground))' }}>Loudspeakers, Changi T3</div>
                <div className="relative text-xs" style={{ color: 'hsl(var(--muted-foreground))' }}>Singapore — one deployment</div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }}
                className="flex flex-col items-center gap-3 p-8 rounded-2xl text-center"
                style={{ background: 'hsl(var(--card))', border: '1px solid hsl(var(--primary) / 0.25)' }}>
                <div className="text-5xl font-black tabular-nums" style={{ fontFamily: 'var(--font-heading)', color: 'hsl(var(--primary))' }}>
                  2018
                </div>
                <div className="text-sm font-semibold" style={{ color: 'hsl(var(--foreground))' }}>First IP deployment</div>
                <div className="text-xs" style={{ color: 'hsl(var(--muted-foreground))' }}>PT Kereta Api Indonesia</div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* ── TIMELINE ─────────────────────────────────────────────────────── */}
        <section ref={timelineRef} className="py-24 lg:py-32" style={{
          background: 'hsl(var(--surface-l1))',
          borderTop: '1px solid hsl(var(--black) / 0.50)',
          borderBottom: '1px solid hsl(var(--white) / 0.04)'
        }}>
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <motion.div variants={stagger} initial="hidden" animate={timelineInView ? 'visible' : 'hidden'} className="flex flex-col gap-14">

              {/* Section header */}
              <motion.div variants={fadeUp} className="flex flex-col gap-4 max-w-2xl">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-px" style={{ background: 'hsl(var(--primary))' }} />
                  <span className="text-xs font-semibold tracking-widest uppercase" style={{ color: 'hsl(var(--primary))' }}>
                    Our history
                  </span>
                </div>
                <h2 className="text-3xl md:text-4xl font-black"
                style={{ fontFamily: 'var(--font-heading)', color: 'hsl(var(--grey-high))' }}>
                  A century in the making
                </h2>
              </motion.div>

              {/* Column headers */}
              <motion.div variants={fadeUp} className="hidden md:grid md:grid-cols-2 gap-8">
                <div className="flex items-center gap-3 pb-4" style={{ borderBottom: '1px solid hsl(var(--accent) / 0.35)' }}>
                  <div className="w-2 h-2 rounded-full shrink-0" style={{ background: 'hsl(var(--accent))' }} />
                  <span className="text-xs font-bold tracking-widest uppercase" style={{ color: 'hsl(var(--accent))' }}>
                    Merlaud Heritage — 1923 onwards
                  </span>
                </div>
                <div className="flex items-center gap-3 pb-4" style={{ borderBottom: '1px solid hsl(var(--primary) / 0.35)' }}>
                  <div className="w-2 h-2 rounded-full shrink-0" style={{ background: 'hsl(var(--primary))' }} />
                  <span className="text-xs font-bold tracking-widest uppercase" style={{ color: 'hsl(var(--primary))' }}>
                    WAVMerlaud — 2003 onwards
                  </span>
                </div>
              </motion.div>

              {/* Two-column timeline grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-0 relative">

                {/* Centre divider — desktop only */}
                <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px -translate-x-1/2"
                style={{ background: 'linear-gradient(to bottom, hsl(var(--primary) / 0.08), hsl(var(--primary) / 0.25) 20%, hsl(var(--primary) / 0.25) 80%, hsl(var(--primary) / 0.08))' }} />

                {/* LEFT COLUMN — Merlaud heritage */}
                <div className="flex flex-col gap-0 relative">
                  {/* Mobile vertical line */}
                  <div className="absolute left-[7px] top-0 bottom-0 w-px md:hidden"
                  style={{ background: 'hsl(var(--accent) / 0.3)' }} />

                  {about.timeline.filter((item) =>
                  ['tl1', 'tl1b', 'tl2a', 'tl2b', 'tl3b', 'tl4', 'tl4b', 'tl4c'].includes(item.id)
                  ).map((item, idx) =>
                  <motion.div key={item.id}
                  initial={{ opacity: 0, x: -18 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.08, duration: 0.45, ease: 'easeOut' as const }}
                  className="relative flex items-start gap-4 pb-8 pl-7 md:pl-0 md:pr-8">

                      {/* Mobile dot */}
                      <div className="absolute left-0 top-1.5 w-3.5 h-3.5 rounded-full z-10 md:hidden"
                    style={{ background: 'hsl(var(--accent))', boxShadow: '0 0 0 3px hsl(var(--accent) / 0.18), 0 0 10px hsl(var(--accent) / 0.25)' }} />

                      {/* Desktop dot — right edge of left column */}
                      <div className="hidden md:block absolute right-[-7px] top-2 w-3.5 h-3.5 rounded-full z-10"
                    style={{ background: 'hsl(var(--accent))', boxShadow: '0 0 0 3px hsl(var(--accent) / 0.18), 0 0 10px hsl(var(--accent) / 0.25)' }} />

                      <div className="relative flex flex-col gap-1.5 p-4 rounded-xl w-full"
                    style={{
                      background: 'hsl(var(--surface-l2))',
                      border: '1px solid hsl(var(--accent) / 0.15)',
                      boxShadow: 'var(--shadow-depth-sm)'
                    }}>
                        <div className="absolute top-0 left-4 right-4 h-px pointer-events-none"
                      style={{ background: 'linear-gradient(90deg, transparent, hsl(var(--accent) / 0.12), transparent)' }} />
                        <div className="flex items-center gap-2.5 flex-wrap">
                          <span className="text-xs font-mono font-bold px-2 py-0.5 rounded"
                        style={{ background: 'hsl(var(--surface-l4))', color: 'hsl(var(--accent))', border: '1px solid hsl(var(--accent) / 0.25)' }}>
                            {item.year}
                          </span>
                          <h3 className="text-sm font-bold" style={{ fontFamily: 'var(--font-heading)', color: 'hsl(var(--grey-high))' }}>
                            {item.event}
                          </h3>
                        </div>
                        <p className="text-xs leading-relaxed" style={{ color: 'hsl(var(--grey-mid))' }}>
                          {item.detail}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </div>

                {/* RIGHT COLUMN — WAVMerlaud */}
                <div className="flex flex-col gap-0 relative">
                  {/* Mobile vertical line */}
                  <div className="absolute left-[7px] top-0 bottom-0 w-px md:hidden"
                  style={{ background: 'hsl(var(--primary) / 0.3)' }} />

                  {about.timeline.filter((item) =>
                  ['tl2', 'tl3', 'tl3a', 'tl3c', 'tl5', 'tl6'].includes(item.id)
                  ).map((item, idx) =>
                  <motion.div key={item.id}
                  initial={{ opacity: 0, x: 18 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.08, duration: 0.45, ease: 'easeOut' as const }}
                  className="relative flex items-start gap-4 pb-8 pl-7 md:pl-8">

                      {/* Mobile dot */}
                      <div className="absolute left-0 top-1.5 w-3.5 h-3.5 rounded-full z-10 md:hidden"
                    style={{ background: 'hsl(var(--primary))', boxShadow: '0 0 0 3px hsl(var(--primary) / 0.18), 0 0 10px hsl(var(--primary) / 0.25)' }} />

                      {/* Desktop dot — left edge of right column */}
                      <div className="hidden md:block absolute left-[-7px] top-2 w-3.5 h-3.5 rounded-full z-10"
                    style={{ background: 'hsl(var(--primary))', boxShadow: '0 0 0 3px hsl(var(--primary) / 0.18), 0 0 10px hsl(var(--primary) / 0.25)' }} />

                      <div className="relative flex flex-col gap-1.5 p-4 rounded-xl w-full"
                    style={{
                      background: 'hsl(var(--surface-l2))',
                      border: '1px solid hsl(var(--primary) / 0.15)',
                      boxShadow: 'var(--shadow-depth-sm)'
                    }}>
                        <div className="absolute top-0 left-4 right-4 h-px pointer-events-none"
                      style={{ background: 'linear-gradient(90deg, transparent, hsl(var(--primary) / 0.12), transparent)' }} />
                        <div className="flex items-center gap-2.5 flex-wrap">
                          <span className="text-xs font-mono font-bold px-2 py-0.5 rounded"
                        style={{ background: 'hsl(var(--surface-l4))', color: 'hsl(var(--primary))', border: '1px solid hsl(var(--primary) / 0.25)' }}>
                            {item.year}
                          </span>
                          <h3 className="text-sm font-bold" style={{ fontFamily: 'var(--font-heading)', color: 'hsl(var(--grey-high))' }}>
                            {item.event}
                          </h3>
                        </div>
                        <p className="text-xs leading-relaxed" style={{ color: 'hsl(var(--grey-mid))' }}>
                          {item.detail}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </div>

              </div>
            </motion.div>
          </div>
        </section>

        <WaveDivider />

        {/* ── VALUES ───────────────────────────────────────────────────────── */}
        <section ref={valuesRef} className="py-24 lg:py-32" style={{ background: 'hsl(var(--background))' }}>
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <motion.div variants={stagger} initial="hidden" animate={valuesInView ? 'visible' : 'hidden'} className="flex flex-col gap-14">

              <motion.div variants={fadeUp} className="flex flex-col gap-4 max-w-2xl">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-px" style={{ background: 'hsl(var(--primary))' }} />
                  <span className="text-xs font-semibold tracking-widest uppercase" style={{ color: 'hsl(var(--primary))' }}>
                    How we work
                  </span>
                </div>
                <h2 className="text-3xl md:text-4xl font-black"
                style={{ fontFamily: 'var(--font-heading)', color: 'hsl(var(--foreground))' }}>
                  What we stand for
                </h2>
              </motion.div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {about.values.map((v, idx) =>
                <motion.div key={v.id}
                variants={fadeUp}
                className="flex flex-col gap-4 p-7 rounded-2xl"
                style={{ background: 'hsl(var(--card))', border: '1px solid hsl(var(--border))' }}>
                    <div className="flex items-center gap-4">
                      <div className="shrink-0 w-10 h-10 rounded-xl flex items-center justify-center text-sm font-black"
                    style={{
                      fontFamily: 'var(--font-heading)',
                      background: idx % 2 === 0 ? 'hsl(var(--primary) / 0.12)' : 'hsl(var(--accent) / 0.12)',
                      color: idx % 2 === 0 ? 'hsl(var(--primary))' : 'hsl(var(--accent))',
                      border: `1px solid ${idx % 2 === 0 ? 'hsl(var(--primary) / 0.3)' : 'hsl(var(--accent) / 0.3)'}`
                    }}>
                        {String(idx + 1).padStart(2, '0')}
                      </div>
                      <h3 className="text-base font-bold" style={{ fontFamily: 'var(--font-heading)', color: 'hsl(var(--foreground))' }}>
                        {v.title}
                      </h3>
                    </div>
                    <p className="text-sm leading-relaxed" style={{ color: 'hsl(var(--muted-foreground))' }}>
                      {v.body}
                    </p>
                  </motion.div>
                )}
              </div>
            </motion.div>
          </div>
        </section>

        {/* ── CTA BAND ─────────────────────────────────────────────────────── */}
        <section ref={ctaRef} className="relative py-24 overflow-hidden" style={{ background: 'hsl(var(--card))' }}>
          <div className="absolute inset-0 pointer-events-none" style={{
            background: 'radial-gradient(ellipse 70% 70% at 50% 50%, hsl(var(--primary) / 0.08) 0%, transparent 70%)'
          }} />
          <div className="absolute inset-0 pointer-events-none" style={{
            backgroundImage: `linear-gradient(hsl(var(--primary) / 0.04) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--primary) / 0.04) 1px, transparent 1px)`,
            backgroundSize: '40px 40px'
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
              {about.cta.headline}
            </motion.h2>
            <motion.p variants={fadeUp} className="text-base leading-relaxed max-w-xl"
            style={{ color: 'hsl(var(--muted-foreground))' }}>
              {about.cta.body}
            </motion.p>
            <motion.div variants={fadeUp} className="flex flex-col sm:flex-row gap-4">
              <Link to="/contact"
              className="inline-flex items-center justify-center px-8 py-4 text-sm font-bold rounded-lg transition-all duration-200"
              style={{ background: 'hsl(var(--accent))', color: 'hsl(var(--accent-foreground))' }}
              onMouseEnter={(e) => {(e.currentTarget as HTMLElement).style.filter = 'brightness(0.88)';}}
              onMouseLeave={(e) => {(e.currentTarget as HTMLElement).style.filter = 'none';}}>
                {about.cta.primary}
              </Link>
              <Link to="/technology"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 text-sm font-semibold rounded-lg transition-all duration-200"
              style={{ border: '1px solid hsl(var(--primary) / 0.5)', color: 'hsl(var(--primary))' }}
              onMouseEnter={(e) => {(e.currentTarget as HTMLElement).style.background = 'hsl(var(--primary) / 0.1)';(e.currentTarget as HTMLElement).style.borderColor = 'hsl(var(--primary) / 0.8)';}}
              onMouseLeave={(e) => {(e.currentTarget as HTMLElement).style.background = 'transparent';(e.currentTarget as HTMLElement).style.borderColor = 'hsl(var(--primary) / 0.5)';}}>
                {about.cta.secondary}
              </Link>
            </motion.div>
          </motion.div>
        </section>
      </main>
    </>);

}