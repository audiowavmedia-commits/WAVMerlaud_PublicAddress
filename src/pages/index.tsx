import { useRef, useMemo } from 'react';
import { Link } from 'react-router';
import SeoHead from '@/components/SeoHead';
import FaqSection from '@/components/FaqSection';
import { platformNode } from '@/lib/site-facts';
import { motion, useInView } from 'motion/react';
import { Network, ArrowRight } from 'lucide-react';
import { home } from 'virtual:content';
import ZoneMap from '@/components/ZoneMap';
import AppFunnel from '@/components/AppFunnel';
import { useCountUp } from '@/hooks/useCountUp';

// ─── Waveform divider ─────────────────────────────────────────────────────────
function WaveDivider() {
  const miniPoints = useMemo(() => Array.from({ length: 60 }, (_, i) => {
    const x = i / 59 * 100;
    const y = 50 + Math.sin(i / 59 * Math.PI * 8) * 20 * Math.sin(i / 59 * Math.PI);
    return `${x},${y}`;
  }).join(' '), []);
  return (
    <div className="w-full overflow-hidden" style={{ height: '40px' }}>
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="w-full h-full">
        <polyline points={miniPoints} fill="none" stroke="hsl(var(--primary) / 0.25)" strokeWidth="0.8" />
      </svg>
    </div>);
}

// ─── Five-layer OS diagram ────────────────────────────────────────────────────
const OS_LAYERS = [
{ id: 'l1', label: 'Applications', caption: 'Music, paging, emergency voice and automated announcements. Add one without touching the wiring.', color: 'primary' },
{ id: 'l2', label: 'Control plane', caption: 'Zones, priorities, schedules, permissions and a full audit trail. One screen, on any device.', color: 'primary' },
{ id: 'l3', label: 'Supervision', caption: 'Every line and every endpoint checked continuously. Faults located to the zone and reported — not discovered.', color: 'accent' },
{ id: 'l4', label: 'Transport', caption: 'Standard IP networking. Your existing infrastructure, your existing IT team.', color: 'primary' },
{ id: 'l5', label: 'Endpoints', caption: 'Merlaud amplifiers and loudspeakers, built for this since 1923.', color: 'primary' }];


// ─── Proof deployments ────────────────────────────────────────────────────────
const PROOF = [
{ id: 'p1', place: 'Singapore Changi, Terminal 3', figure: '~12,000', figureLabel: 'speakers', line: "Merlaud hardware across one of the world's busiest airports — terminal-wide paging and background music.", imageSlot: 'imported/image-1789703244925' },
{ id: 'p2', place: 'PT Kereta Api Indonesia', figure: '2018', figureLabel: 'first IP deployment', line: "Merlaud hardware — the first IP PA deployment on Indonesia's national rail network, live since 2018.", imageSlot: 'imported/image-1789706907503' },
{ id: 'p3', place: 'SNCF & RATP, France', figure: 'Since 1947', figureLabel: 'rail & metro', line: 'Merlaud hardware for passenger information across France\'s national rail and Paris Metro networks.', imageSlot: 'imported/image-1789706969213' },
{ id: 'p4', place: 'PITX, Manila', figure: '24', figureLabel: 'zones', line: "Merlaud hardware across 24 zones at the Philippines' main intermodal transport hub — live zone monitoring and scheduled announcements.", imageSlot: 'imported/image-1789728492075' }];


// ─── Six sector tiles ─────────────────────────────────────────────────────────
const SECTORS_FULL = [
{ id: 's1', name: 'Retail & Malls', line: 'Trading-hours music, tenant paging, evacuation and sponsored audio on one system.', slug: '/spaces' },
{ id: 's2', name: 'Supermarkets & QSR', line: 'Multi-site audio with per-store zones and a dead speaker report you can act on.', slug: '/spaces' },
{ id: 's3', name: 'Transport', line: 'Passenger information and emergency voice at terminal scale, synchronised across every platform.', slug: '/spaces' },
{ id: 's4', name: 'Industrial', line: 'Announcements that carry over plant noise, and alarms tied to gas, O₂ and flood sensors.', slug: '/spaces' },
{ id: 's5', name: 'Education & Healthcare', line: 'Zone-precise communication with life-safety compliance built in.', slug: '/spaces' },
{ id: 's6', name: 'Offices & Mixed-Use', line: 'Managed audio across floors and tenancies from a single interface.', slug: '/spaces' }];


// ─── Main page ────────────────────────────────────────────────────────────────
export default function HomePage() {
  const heroRef = useRef<HTMLDivElement>(null);
  const problemRef = useRef<HTMLDivElement>(null);
  const platformRef = useRef<HTMLDivElement>(null);
  const pillarsRef = useRef<HTMLDivElement>(null);
  const proofRef = useRef<HTMLDivElement>(null);
  const sectorsRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const changiRef = useRef<HTMLDivElement>(null);

  const problemInView = useInView(problemRef, { once: true, margin: '-80px' });
  const platformInView = useInView(platformRef, { once: true, margin: '-80px' });
  const pillarsInView = useInView(pillarsRef, { once: true, margin: '-80px' });
  const proofInView = useInView(proofRef, { once: true, margin: '-80px' });
  const sectorsInView = useInView(sectorsRef, { once: true, margin: '-80px' });
  const ctaInView = useInView(ctaRef, { once: true, margin: '-80px' });
  const changiInView = useInView(changiRef, { once: true, margin: '-60px' });
  const heroStatRef = useRef<HTMLDivElement>(null);
  const heroStatInView = useInView(heroStatRef, { once: true, margin: '0px' });

  // Count-up for the Changi ~12,000 speakers stat (proof card)
  const changiCount = useCountUp(changiInView, { target: 12000, duration: 1800, delay: 200 });
  // Count-up for the hero stat band
  const heroSpeakerCount = useCountUp(heroStatInView, { target: 12000, duration: 6000, delay: 300 });

  const fadeUp = {
    hidden: { opacity: 0, y: 32 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' as const } }
  };
  const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.1 } } };

  return (
    <>
      <SeoHead path="/" extraNodes={[platformNode()]} />

      <main className="overflow-x-hidden">
        {/* ── HERO ─────────────────────────────────────────────────────────── */}
        <section
          ref={heroRef}
          className="relative min-h-screen flex items-center overflow-hidden"
          style={{ paddingTop: '94px' }}>

          {/* Hero background image — full bleed */}
          <div className="absolute inset-0 pointer-events-none overflow-hidden" style={{ background: 'hsl(var(--surface-deeper))' }}>
            <img
              src="/airo-assets/images/uploads/hero-e3cd21cpcm-1789702367717-file-ayzqndunob"
              alt=""
              className="absolute inset-0 w-full h-full"
              style={{ objectFit: 'cover', objectPosition: 'center center', opacity: 0.05 }}
              loading="eager"
              fetchPriority="high"
              decoding="async"
              width={1920}
              height={1080} />
            
          </div>

          {/* Mobile: full dark veil for readability */}
          <div className="absolute inset-0 pointer-events-none lg:hidden"
          style={{ background: 'hsl(var(--surface-deeper) / 0.88)' }} />

          {/* Desktop: strong left wash — fully opaque first 45%, firm fade through 65%, clear on right */}
          <div className="absolute inset-0 pointer-events-none hidden lg:block"
          style={{ background: 'linear-gradient(to right, hsl(var(--surface-deeper)) 0%, hsl(var(--surface-deeper)) 45%, hsl(var(--surface-deeper) / 0.88) 58%, hsl(var(--surface-deeper) / 0.40) 72%, transparent 85%)' }} />

          {/* Bottom fade into next section */}
          <div className="absolute bottom-0 left-0 right-0 h-32 pointer-events-none"
          style={{ background: 'linear-gradient(to bottom, transparent, hsl(var(--surface-deeper)))' }} />

          {/* Opal-style spotlight — large asymmetric lime orb, offset left, taller than wide */}
          <div className="absolute pointer-events-none"
          style={{ top: '-15%', left: '-18%', width: '72%', height: '130%', background: 'radial-gradient(ellipse 55% 60% at 38% 48%, hsl(var(--primary) / 0.11) 0%, hsl(var(--primary) / 0.04) 40%, transparent 68%)' }} />
          {/* Secondary amber accent orb — lower, offset right of text block */}
          <div className="absolute pointer-events-none"
          style={{ top: '60%', left: '8%', width: '40%', height: '55%', background: 'radial-gradient(ellipse 60% 55% at 35% 45%, hsl(var(--accent) / 0.08) 0%, transparent 65%)' }} />

          <div className="relative max-w-7xl mx-auto px-6 lg:px-8 w-full py-16 lg:py-0" style={{ minHeight: 'calc(100vh - 72px)' }}>
            <div className="flex items-center h-full" style={{ minHeight: 'calc(100vh - 72px)' }}>
              {/* Two-column layout: text left, zone map right */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 xl:gap-16 items-center w-full">

                {/* ── Left: headline + CTAs + stats ── */}
                <div className="flex flex-col gap-8 w-full">

                  {/* Eyebrow */}
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: 0.1 }}
                    className="flex items-center gap-3">
                    <div className="w-8 h-px" style={{ background: 'hsl(var(--primary))' }} />
                    <span className="text-xs font-semibold tracking-widest uppercase" style={{ color: 'hsl(var(--primary))' }}>
                      {home.hero.eyebrow}
                    </span>
                  </motion.div>

                  {/* H1 */}
                  <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.2 }}>
                    <h1
                      className="text-3xl sm:text-4xl md:text-5xl font-black leading-tight"
                      style={{ fontFamily: 'var(--font-heading)', color: 'hsl(var(--white-pure))' }}>
                      <span>{home.hero.headline}</span>
                    </h1>
                  </motion.div>

                  {/* Sub */}
                  <motion.p
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.35 }}
                    className="text-base lg:text-lg leading-relaxed"
                    style={{ color: 'hsl(var(--white-pure) / 0.80)' }}>
                    {home.hero.body}
                  </motion.p>

                  {/* CTAs */}
                  <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.45 }}
                    className="flex flex-col sm:flex-row gap-4">
                    <Link
                      to="/contact"
                      className="text-xs inline-flex items-center justify-center px-7 py-3.5 font-bold rounded transition-all duration-200"
                      style={{ background: 'hsl(var(--accent))', color: 'hsl(var(--accent-foreground))', letterSpacing: '0.03em' }}
                      onMouseEnter={(e) => {(e.currentTarget as HTMLElement).style.filter = 'brightness(0.88)';(e.currentTarget as HTMLElement).style.boxShadow = '0 0 28px hsl(var(--accent) / 0.45)';}}
                      onMouseLeave={(e) => {(e.currentTarget as HTMLElement).style.filter = 'none';(e.currentTarget as HTMLElement).style.boxShadow = 'none';}}>
                      {home.hero.ctaPrimary}
                    </Link>
                    <Link
                      to="/technology"
                      className="inline-flex items-center justify-center px-7 py-3.5 text-sm font-semibold rounded transition-all duration-200"
                      style={{ border: '1px solid hsl(var(--primary) / 0.6)', color: 'hsl(var(--primary))', letterSpacing: '0.03em', background: 'hsl(var(--primary) / 0.08)' }}
                      onMouseEnter={(e) => {(e.currentTarget as HTMLElement).style.background = 'hsl(var(--primary) / 0.18)';(e.currentTarget as HTMLElement).style.borderColor = 'hsl(var(--primary))';}}
                      onMouseLeave={(e) => {(e.currentTarget as HTMLElement).style.background = 'hsl(var(--primary) / 0.08)';(e.currentTarget as HTMLElement).style.borderColor = 'hsl(var(--primary) / 0.6)';}}>
                      {home.hero.ctaSecondary}
                    </Link>
                  </motion.div>

                  {/* Stat band */}
                  <motion.div
                    ref={heroStatRef}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.55 }}
                    className="grid grid-cols-3 gap-1.5 sm:gap-3 pt-2">
                    {home.hero.stats.map((stat) =>
                    <div
                      key={stat.id}
                      className="card-float flex flex-col items-start gap-1 sm:gap-1.5 px-3 sm:px-5 py-3 sm:py-4 rounded-xl relative overflow-hidden"
                      style={{
                        background: 'hsl(var(--white) / 0.03)',
                        border: '1px solid hsl(var(--white) / 0.08)',
                        backdropFilter: 'blur(24px)',
                      }}>
                      {/* Top-edge highlight — light hitting the top face */}
                      <div className="absolute top-0 left-0 right-0 h-px pointer-events-none"
                        style={{ background: 'linear-gradient(90deg, transparent 10%, hsl(var(--white) / 0.20) 50%, transparent 90%)' }} />
                        <div className="flex items-baseline gap-1 shrink-0 flex-wrap">
                          {stat.id === 'stat-1' ? (
                            <span
                              className="text-lg sm:text-2xl font-black tabular-nums"
                              style={{
                                fontFamily: 'var(--font-heading)',
                                color: 'hsl(var(--primary))',
                                textShadow: heroStatInView
                                  ? '0 0 8px hsl(var(--primary) / 0.9), 0 0 24px hsl(var(--primary) / 0.6), 0 0 48px hsl(var(--primary) / 0.35)'
                                  : 'none',
                                transition: 'text-shadow 0.4s ease-out',
                              }}
                            >
                              {/* Static value in HTML for crawlers; JS animates from 0 once in view */}
                              {Number(heroSpeakerCount) > 0 ? heroSpeakerCount : 12000}
                            </span>
                          ) : (
                            <span className="text-lg sm:text-2xl font-black" style={{ fontFamily: 'var(--font-heading)', color: 'hsl(var(--accent))' }}>
                              {stat.value}
                            </span>
                          )}
                          <span className="text-xs font-bold" style={{ color: 'hsl(var(--primary))' }}>
                            {stat.unit}
                          </span>
                        </div>
                        <span className="text-xs leading-snug" style={{ color: 'hsl(var(--white-pure) / 0.60)' }}>
                          {stat.label}
                        </span>
                      </div>
                    )}
                  </motion.div>

                </div>

                {/* ── Right: zone map (hidden on mobile to keep hero clean) ── */}
                <motion.div
                  className="hidden lg:block w-full"
                  initial={{ opacity: 0, x: 24 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8, delay: 0.5, ease: 'easeOut' as const }}>
                  <ZoneMap />
                </motion.div>

              </div>
            </div>
          </div>
        </section>

        <WaveDivider />

        {/* ── THE PROBLEM ──────────────────────────────────────────────────── */}
        <section
          ref={problemRef}
          className="relative overflow-hidden py-14 lg:py-32 cv-auto"
          style={{
            borderTop: '1px solid hsl(var(--black) / 0.50)',
            borderBottom: '1px solid hsl(var(--white) / 0.04)'
          }}>

          {/* Full-bleed background image */}
          <img
            src="/airo-assets/images/pages/home/problem-engineer"
            alt=""
            aria-hidden="true"
            className="absolute inset-0 w-full h-full object-cover"
            loading="lazy"
            width={1600}
            height={900} />
          

          {/* Dark overlay — heavy on left where text sits, fades to clear on right */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{ background: 'linear-gradient(to right, hsl(var(--black) / 0.95) 0%, hsl(var(--black) / 0.92) 40%, hsl(var(--black) / 0.60) 65%, hsl(var(--black) / 0.08) 100%)' }} />

          {/* Content — max-w-7xl container, text capped at ~45% on desktop */}
          <div className="relative max-w-7xl mx-auto px-6 lg:px-8 w-full">
            <motion.div
              variants={stagger}
              initial="hidden"
              animate={problemInView ? 'visible' : 'hidden'}
              className="flex flex-col gap-10 w-full max-w-sm lg:max-w-[45%]">

              <motion.div variants={fadeUp} className="flex flex-col gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-px" style={{ background: 'hsl(var(--accent))' }} />
                  <span className="text-xs font-semibold tracking-widest uppercase" style={{ color: 'hsl(var(--accent))' }}>
                    The Problem
                  </span>
                </div>
                <h2
                  className="text-3xl font-black"
                  style={{ fontFamily: 'var(--font-heading)', color: 'hsl(var(--grey-high))' }}>Most buildings run four audio 
systems 
and manage none of them.</h2>
              </motion.div>

              <motion.div variants={fadeUp} className="flex flex-col gap-6">
                <p className="text-base lg:text-lg leading-relaxed" style={{ color: 'hsl(var(--grey-mid))' }}>
                  Background music comes from one supplier. Paging runs on an amplifier in a cupboard. Emergency voice sits under the fire contract, tested annually. Announcements are made by whoever is holding the handheld mic. Four systems, four invoices, four sets of cabling — and no single person who can tell you whether the speaker above door 12 is still connected.
                </p>
                <p
                  className="text-base lg:text-lg leading-relaxed font-semibold"
                  style={{ color: 'hsl(var(--grey-high))' }}>
                  Nobody notices a failed speaker until the moment it was needed. That moment is usually an evacuation.
                </p>
              </motion.div>

            </motion.div>
          </div>
        </section>

        <WaveDivider />

        {/* ── THE PLATFORM — five-layer OS diagram ─────────────────────────── */}
        <section
          ref={platformRef}
          className="relative py-14 lg:py-32 overflow-hidden cv-auto"
          style={{
            background: 'hsl(var(--surface-l0))',
            borderTop: '1px solid hsl(var(--white) / 0.05)',
            boxShadow: 'inset 0 4px 24px hsl(var(--black) / 0.30)'
          }}>
          {/* Opal-style spotlight — large asymmetric lime orb, offset upper-left */}
          <div className="absolute pointer-events-none"
            style={{ top: '-20%', left: '-10%', width: '90%', height: '100%', background: 'radial-gradient(ellipse 50% 55% at 35% 40%, hsl(var(--primary) / 0.09) 0%, hsl(var(--primary) / 0.03) 45%, transparent 68%)' }} />
          {/* Secondary orb — lower right, amber */}
          <div className="absolute pointer-events-none"
            style={{ bottom: '-15%', right: '-5%', width: '60%', height: '70%', background: 'radial-gradient(ellipse 55% 50% at 65% 60%, hsl(var(--accent) / 0.06) 0%, transparent 65%)' }} />
          <div className="max-w-7xl mx-auto px-6 lg:px-8 relative">
            <motion.div
              variants={stagger}
              initial="hidden"
              animate={platformInView ? 'visible' : 'hidden'}
              className="flex flex-col gap-10 lg:gap-16">

              <motion.div variants={fadeUp} className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">

                {/* Left — text + layer stack */}
                <div className="flex flex-col gap-10 w-full max-w-2xl mx-auto lg:max-w-none lg:mx-0">
                  <div className="flex flex-col gap-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-px" style={{ background: 'hsl(var(--primary))' }} />
                      <span className="text-xs font-semibold tracking-widest uppercase" style={{ color: 'hsl(var(--primary))' }}>
                        {home.partners.eyebrow}
                      </span>
                    </div>
                    <h2 className="text-3xl md:text-4xl font-black" style={{ fontFamily: 'var(--font-heading)', color: 'hsl(var(--grey-high))' }}>
                      {home.partners.headline}
                    </h2>
                    <p className="text-base leading-relaxed" style={{ color: 'hsl(var(--grey-mid))' }}>
                      {home.partners.body}
                    </p>
                  </div>

                  {/* Five-layer stack */}
                  <div className="flex flex-col gap-2">
                    {OS_LAYERS.map((layer, i) =>
                    <div key={layer.id}
                    className={`card-float${layer.color === 'accent' ? '-accent' : ''} relative flex items-start gap-4 p-4 rounded-xl overflow-hidden`}
                    style={{
                      background: 'hsl(var(--white) / 0.03)',
                      border: `1px solid hsl(var(--${layer.color}) / ${layer.color === 'accent' ? '0.18' : '0.10'})`,
                      backdropFilter: 'blur(16px)',
                    }}>
                      {/* Top-edge highlight */}
                      <div className="absolute top-0 left-0 right-0 h-px pointer-events-none"
                        style={{ background: `linear-gradient(90deg, transparent 5%, hsl(var(--${layer.color}) / 0.22) 50%, transparent 95%)` }} />
                      <div className="flex items-center gap-3 w-28 sm:w-36 shrink-0">
                        <div className="w-6 h-6 rounded flex items-center justify-center text-xs font-bold shrink-0"
                        style={{ background: `hsl(var(--${layer.color}) / 0.15)`, color: `hsl(var(--${layer.color}))`, border: `1px solid hsl(var(--${layer.color}) / 0.3)` }}>
                          {i + 1}
                        </div>
                        <span className="text-sm font-bold" style={{ color: `hsl(var(--${layer.color}))` }}>
                          {layer.label}
                        </span>
                      </div>
                      <p className="text-sm leading-relaxed" style={{ color: 'hsl(var(--grey-mid))' }}>
                        {layer.caption}
                      </p>
                    </div>
                    )}
                    <div className="flex justify-start pl-10 pt-1">
                      <span className="text-xs" style={{ color: 'hsl(var(--grey-dim))' }}>↑ hardware abstracted away from the user</span>
                    </div>
                  </div>

                  {/* Five-app funnel — shows all five applications merging into one OS */}
                  <AppFunnel />

                  {/* Integration callout — existing fire alarm & sensors feed the OS */}
                  <div
                    className="card-float-accent relative flex flex-col sm:flex-row items-start sm:items-center gap-4 p-5 rounded-2xl overflow-hidden"
                    style={{
                      background: 'hsl(var(--white) / 0.03)',
                      border: '1px solid hsl(var(--accent) / 0.18)',
                      backdropFilter: 'blur(16px)',
                    }}>
                    <div className="absolute top-0 left-0 right-0 h-px pointer-events-none"
                      style={{ background: 'linear-gradient(90deg, transparent 5%, hsl(var(--accent) / 0.25) 50%, transparent 95%)' }} />
                    <div
                      className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0"
                      style={{ background: 'hsl(var(--accent) / 0.15)', border: '1px solid hsl(var(--accent) / 0.3)' }}>
                      <Network className="w-5 h-5" style={{ color: 'hsl(var(--accent))' }} />
                    </div>
                    <div className="flex flex-col gap-1.5 flex-1 min-w-0">
                      <h3 className="text-base font-bold leading-snug" style={{ fontFamily: 'var(--font-heading)', color: 'hsl(var(--foreground))' }}>
                        {home.integration.headline}
                      </h3>
                      <p className="text-sm leading-relaxed" style={{ color: 'hsl(var(--grey-mid))' }}>
                        {home.integration.body}
                      </p>
                    </div>
                    <Link
                      to="/technology#integration"
                      className="shrink-0 inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold rounded transition-all duration-200 hover:brightness-110"
                      style={{
                        background: 'hsl(var(--accent) / 0.12)',
                        color: 'hsl(var(--accent))',
                        border: '1px solid hsl(var(--accent) / 0.35)',
                      }}>
                      {home.integration.ctaLabel}
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>

                {/* Right — image with Opal-style perspective tilt + glow (desktop only) */}
                <div className="relative hidden lg:flex items-center justify-center">
                  {/* Ambient glow — large, positioned BELOW and behind the card (Opal technique) */}
                  <div className="absolute pointer-events-none"
                    style={{ bottom: '-30%', left: '5%', right: '5%', height: '60%', background: 'radial-gradient(ellipse 70% 60% at 50% 80%, hsl(var(--primary) / 0.18) 0%, hsl(var(--primary) / 0.06) 45%, transparent 70%)' }} />
                  {/* Side glow — bleeds from the right edge */}
                  <div className="absolute pointer-events-none"
                    style={{ top: '10%', right: '-15%', width: '40%', height: '80%', background: 'radial-gradient(ellipse 60% 55% at 70% 50%, hsl(var(--primary) / 0.10) 0%, transparent 65%)' }} />
                  <div className="relative rounded-2xl overflow-hidden w-full"
                    style={{
                      aspectRatio: '4/3',
                      transform: 'var(--transform-tilt)',
                      boxShadow: 'var(--shadow-card-glow-primary)',
                      border: '1px solid hsl(var(--white) / 0.09)'
                    }}>
                    {/* Top-edge highlight — light hitting the top face */}
                    <div className="absolute top-0 left-0 right-0 h-px z-10 pointer-events-none"
                      style={{ background: 'linear-gradient(90deg, transparent 5%, hsl(var(--white) / 0.28) 50%, transparent 95%)' }} />
                    {/* Left-edge highlight — light on the left face of the tilt */}
                    <div className="absolute top-0 left-0 bottom-0 w-px z-10 pointer-events-none"
                      style={{ background: 'linear-gradient(180deg, hsl(var(--white) / 0.15), transparent 60%)' }} />
                    <img
                      src="/airo-assets/images/pages/home/control-room"
                      alt="WAVMerlaud control room"
                      className="w-full h-full object-cover"
                      loading="lazy"
                      width={800}
                      height={600} />
                    <div className="absolute inset-0 pointer-events-none"
                    style={{ background: 'linear-gradient(to top, hsl(var(--surface-l0) / 0.7) 0%, transparent 50%)' }} />
                    <div className="absolute bottom-5 left-5 right-5">
                      <div className="flex items-center gap-2 px-3 py-2 rounded-lg"
                      style={{ background: 'hsl(var(--surface-l2) / 0.9)', border: '1px solid hsl(var(--primary) / 0.3)', backdropFilter: 'blur(10px)' }}>
                        <motion.div className="w-2 h-2 rounded-full shrink-0" style={{ background: 'hsl(var(--primary))' }}
                        animate={{ opacity: [1, 0.3, 1] }} transition={{ duration: 1.4, repeat: Infinity }} />
                        <span className="text-xs font-mono" style={{ color: 'hsl(var(--primary))', letterSpacing: '0.08em' }}>ALL ZONES SUPERVISED</span>
                      </div>
                    </div>
                  </div>
                </div>

              </motion.div>

            </motion.div>
          </div>
        </section>

        <WaveDivider />

        {/* ── THREE PILLARS ─────────────────────────────────────────────────── */}
        <section
          ref={pillarsRef}
          className="relative py-14 lg:py-32 overflow-hidden cv-auto"
          style={{
            background: 'hsl(var(--surface-l1))',
            borderTop: '1px solid hsl(var(--white) / 0.05)'
          }}>
          {/* Opal-style spotlight — large asymmetric lime orb, offset top-right */}
          <div className="absolute pointer-events-none"
            style={{ top: '-25%', right: '-12%', width: '75%', height: '110%', background: 'radial-gradient(ellipse 50% 55% at 72% 32%, hsl(var(--primary) / 0.09) 0%, hsl(var(--primary) / 0.03) 45%, transparent 68%)' }} />
          {/* Floor glow — bleeds up from the bottom */}
          <div className="absolute pointer-events-none"
            style={{ bottom: '-10%', left: '20%', width: '60%', height: '40%', background: 'radial-gradient(ellipse 65% 55% at 50% 90%, hsl(var(--primary) / 0.06) 0%, transparent 65%)' }} />
          <div className="max-w-7xl mx-auto px-6 lg:px-8 relative">
            <motion.div
              variants={stagger}
              initial="hidden"
              animate={pillarsInView ? 'visible' : 'hidden'}
              className="flex flex-col gap-10 lg:gap-16">

              <motion.div variants={fadeUp} className="flex flex-col gap-4 max-w-2xl">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-px" style={{ background: 'hsl(var(--primary))' }} />
                  <span className="text-xs font-semibold tracking-widest uppercase" style={{ color: 'hsl(var(--primary))' }}>
                    {home.capabilities.eyebrow}
                  </span>
                </div>
                <h2
                  className="text-3xl md:text-4xl font-black"
                  style={{ fontFamily: 'var(--font-heading)', color: 'hsl(var(--grey-high))' }}>
                  {home.capabilities.headline}
                </h2>
              </motion.div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {home.capabilities.items.slice(0, 3).map((cap) =>
                <motion.div
                  key={cap.id}
                  variants={fadeUp}
                  className="card-float relative flex flex-col gap-5 p-8 rounded-xl overflow-hidden"
                  style={{
                    background: 'hsl(var(--white) / 0.03)',
                    border: '1px solid hsl(var(--white) / 0.08)',
                    backdropFilter: 'blur(20px)',
                  }}>
                    {/* Top-edge highlight */}
                    <div
                    className="absolute top-0 left-0 right-0 h-px pointer-events-none"
                    style={{ background: 'linear-gradient(90deg, transparent 10%, hsl(var(--white) / 0.20) 50%, transparent 90%)' }} />
                    <div
                    className="text-5xl font-black leading-none"
                    style={{ fontFamily: 'var(--font-heading)', color: 'hsl(var(--primary) / 0.18)' }}>
                      {cap.number}
                    </div>
                    <h3
                    className="text-lg font-bold"
                    style={{ fontFamily: 'var(--font-heading)', color: 'hsl(var(--grey-high))' }}>
                      {cap.title}
                    </h3>
                    <p className="text-sm leading-relaxed" style={{ color: 'hsl(var(--grey-mid))' }}>
                      {cap.description}
                    </p>
                  </motion.div>
                )}
              </div>

            </motion.div>
          </div>
        </section>

        <WaveDivider />

        {/* ── PROOF — deployments ───────────────────────────────────────────── */}
        <section
          ref={proofRef}
          className="relative py-14 lg:py-32 overflow-hidden cv-auto"
          style={{
            background: 'hsl(var(--surface-l0))',
            borderTop: '1px solid hsl(var(--white) / 0.05)',
            boxShadow: 'inset 0 4px 24px hsl(var(--black) / 0.30)'
          }}>
          {/* Opal-style spotlight — large asymmetric amber orb, offset bottom-left */}
          <div className="absolute pointer-events-none"
            style={{ bottom: '-20%', left: '-15%', width: '75%', height: '90%', background: 'radial-gradient(ellipse 52% 58% at 28% 72%, hsl(var(--accent) / 0.09) 0%, hsl(var(--accent) / 0.03) 45%, transparent 68%)' }} />
          {/* Secondary lime orb — upper right */}
          <div className="absolute pointer-events-none"
            style={{ top: '-10%', right: '-8%', width: '55%', height: '60%', background: 'radial-gradient(ellipse 50% 48% at 68% 28%, hsl(var(--primary) / 0.07) 0%, transparent 65%)' }} />
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <motion.div
              variants={stagger}
              initial="hidden"
              animate={proofInView ? 'visible' : 'hidden'}
              className="flex flex-col gap-10 lg:gap-16">

              <motion.div variants={fadeUp} className="flex flex-col gap-4 max-w-2xl">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-px" style={{ background: 'hsl(var(--accent))' }} />
                  <span className="text-xs font-semibold tracking-widest uppercase" style={{ color: 'hsl(var(--accent))' }}>
                    Deployed
                  </span>
                </div>
                <h2
                  className="text-3xl md:text-4xl font-black"
                  style={{ fontFamily: 'var(--font-heading)', color: 'hsl(var(--grey-high))' }}>
                  {home.authority.headline}
                </h2>
                <p className="text-base leading-relaxed" style={{ color: 'hsl(var(--grey-mid))' }}>
                  {home.authority.body}
                </p>
              </motion.div>

              <div className="grid grid-cols-2 md:grid-cols-2 xl:grid-cols-4 gap-4 sm:gap-5">
                {PROOF.map((dep) =>
                <motion.div
                  key={dep.id}
                  ref={dep.id === 'p1' ? changiRef : undefined}
                  variants={fadeUp}
                  className="card-float-accent relative flex flex-col rounded-2xl overflow-hidden"
                  style={{
                    background: 'hsl(var(--white) / 0.03)',
                    border: '1px solid hsl(var(--white) / 0.08)',
                    backdropFilter: 'blur(16px)',
                  }}>
                    {/* Top-edge highlight */}
                    <div className="absolute top-0 left-0 right-0 h-px z-10 pointer-events-none"
                      style={{ background: 'linear-gradient(90deg, transparent 10%, hsl(var(--white) / 0.18) 50%, transparent 90%)' }} />
                    <div className="relative overflow-hidden" style={{ height: '120px' }}>
                      <img
                      src={`/airo-assets/images/${dep.imageSlot}`}
                      alt={dep.place}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                      width={400}
                      height={120} />
                      <div className="absolute inset-0 pointer-events-none"
                    style={{ background: 'linear-gradient(to bottom, transparent 30%, hsl(var(--surface-l2)) 100%)' }} />
                    </div>
                    {/* Content */}
                    <div className="flex flex-col gap-2 sm:gap-3 p-3 sm:p-5 flex-1">
                      <div className="flex items-baseline gap-2">
                        {dep.id === 'p1' ? (
                          /* ── Glowing animated count-up for Changi ── */
                          <span
                            className="text-2xl font-black tabular-nums"
                            style={{
                              fontFamily: 'var(--font-heading)',
                              color: 'hsl(var(--primary))',
                              textShadow: changiInView
                                ? '0 0 8px hsl(var(--primary) / 0.9), 0 0 24px hsl(var(--primary) / 0.6), 0 0 48px hsl(var(--primary) / 0.35)'
                                : 'none',
                              transition: 'text-shadow 0.4s ease-out',
                            }}
                          >
                            ~{Number(changiCount) > 0 ? changiCount : 12000}
                          </span>
                        ) : (
                          <span className="text-2xl font-black" style={{ fontFamily: 'var(--font-heading)', color: 'hsl(var(--accent))' }}>
                            {dep.figure}
                          </span>
                        )}
                        <span className="text-xs font-semibold" style={{ color: 'hsl(var(--grey-dim))' }}>
                          {dep.figureLabel}
                        </span>
                      </div>
                      <h3 className="text-sm font-bold" style={{ fontFamily: 'var(--font-heading)', color: 'hsl(var(--grey-high))' }}>
                        {dep.place}
                      </h3>
                      <p className="text-xs leading-relaxed" style={{ color: 'hsl(var(--grey-mid))' }}>
                        {dep.line}
                      </p>
                    </div>
                  </motion.div>
                )}
              </div>

            </motion.div>
          </div>
        </section>

        <WaveDivider />

        {/* ── WHERE IT RUNS — six sectors ───────────────────────────────────── */}
        <section
          ref={sectorsRef}
          className="relative py-14 lg:py-32 overflow-hidden cv-auto"
          style={{
            background: 'hsl(var(--surface-l1))',
            borderTop: '1px solid hsl(var(--white) / 0.05)'
          }}>
          {/* Opal-style spotlight — large asymmetric lime orb, centred-upper */}
          <div className="absolute pointer-events-none"
            style={{ top: '-15%', left: '15%', width: '70%', height: '80%', background: 'radial-gradient(ellipse 55% 52% at 50% 35%, hsl(var(--primary) / 0.08) 0%, hsl(var(--primary) / 0.02) 50%, transparent 70%)' }} />
          {/* Floor glow — bleeds up from bottom */}
          <div className="absolute pointer-events-none"
            style={{ bottom: '-5%', left: '25%', width: '50%', height: '35%', background: 'radial-gradient(ellipse 60% 50% at 50% 85%, hsl(var(--primary) / 0.05) 0%, transparent 65%)' }} />
          <div className="max-w-7xl mx-auto px-6 lg:px-8 relative">
            <motion.div
              variants={stagger}
              initial="hidden"
              animate={sectorsInView ? 'visible' : 'hidden'}
              className="flex flex-col gap-10 lg:gap-16">

              <motion.div variants={fadeUp} className="flex flex-col gap-4 max-w-2xl">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-px" style={{ background: 'hsl(var(--primary))' }} />
                  <span className="text-xs font-semibold tracking-widest uppercase" style={{ color: 'hsl(var(--primary))' }}>
                    {home.sectors.eyebrow}
                  </span>
                </div>
                <h2
                  className="text-3xl md:text-4xl font-black"
                  style={{ fontFamily: 'var(--font-heading)', color: 'hsl(var(--grey-high))' }}>
                  {home.sectors.headline}
                </h2>
              </motion.div>

              <div className="grid grid-cols-2 md:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-5">
                {SECTORS_FULL.map((sector, i) =>
                <motion.div
                  key={sector.id}
                  variants={fadeUp}
                  className="card-float relative flex flex-col gap-3 p-4 sm:p-7 rounded-2xl overflow-hidden"
                  style={{
                    background: 'hsl(var(--white) / 0.03)',
                    border: '1px solid hsl(var(--white) / 0.08)',
                    backdropFilter: 'blur(18px)',
                  }}>
                    {/* Top-edge highlight */}
                    <div className="absolute top-0 left-0 right-0 h-px pointer-events-none"
                  style={{ background: 'linear-gradient(90deg, transparent 10%, hsl(var(--white) / 0.18) 50%, transparent 90%)' }} />
                    {/* Left accent bar */}
                    <div className="absolute left-0 top-6 bottom-6 w-0.5 rounded-full"
                  style={{ background: 'linear-gradient(180deg, hsl(var(--primary) / 0.6), hsl(var(--primary) / 0.2))' }} />
                    <div className="text-xs font-mono pl-1" style={{ color: 'hsl(var(--grey-dim))' }}>
                      {String(i + 1).padStart(2, '0')}
                    </div>
                    <h3 className="text-xl font-bold pl-1" style={{ fontFamily: 'var(--font-heading)', color: 'hsl(var(--grey-high))' }}>
                      {sector.name}
                    </h3>
                    <p className="text-sm leading-relaxed pl-1" style={{ color: 'hsl(var(--grey-mid))' }}>
                      {sector.line}
                    </p>
                    <Link to={sector.slug} className="mt-auto pt-2 pl-1 text-xs font-semibold flex items-center gap-1.5 transition-colors duration-150"
                  style={{ color: 'hsl(var(--primary))' }}>
                      Learn more
                      <svg viewBox="0 0 16 16" fill="none" className="w-3 h-3" aria-hidden="true">
                        <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </Link>
                  </motion.div>
                )}
              </div>

            </motion.div>
          </div>
        </section>

        <WaveDivider />

        <FaqSection path="/" intro="Straight answers for facility managers, consultants and specifiers." />

        {/* ── CLOSING CTA ───────────────────────────────────────────────────── */}
        <section
          ref={ctaRef}
          className="relative py-14 lg:py-32 overflow-hidden cv-auto"
          style={{
            background: 'hsl(var(--surface-l3))',
            borderTop: '1px solid hsl(var(--white) / 0.07)',
            borderBottom: '1px solid hsl(var(--black) / 0.50)',
            boxShadow: 'var(--shadow-depth-lg)'
          }}>
          {/* Opal-style centred spotlight — strong lime orb, positioned upper-centre */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{ background: 'radial-gradient(ellipse 70% 60% at 50% 30%, hsl(var(--primary) / 0.14) 0%, hsl(var(--primary) / 0.05) 45%, transparent 70%)' }} />
          {/* Floor glow — amber, bleeds up from below */}
          <div
            className="absolute pointer-events-none"
            style={{ bottom: '-15%', left: '50%', transform: 'translateX(-50%)', width: '70%', height: '55%', background: 'radial-gradient(ellipse 65% 55% at 50% 85%, hsl(var(--accent) / 0.09) 0%, transparent 65%)' }} />
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              backgroundImage: `linear-gradient(hsl(var(--primary) / 0.035) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--primary) / 0.035) 1px, transparent 1px)`,
              backgroundSize: '40px 40px'
            }} />
          <div
            className="absolute top-0 left-0 right-0 h-px pointer-events-none"
            style={{ background: 'linear-gradient(90deg, transparent, hsl(var(--white) / 0.14), transparent)' }} />

          <div className="relative max-w-3xl mx-auto px-6 lg:px-8 text-center">
            <motion.div
              variants={stagger}
              initial="hidden"
              animate={ctaInView ? 'visible' : 'hidden'}
              className="flex flex-col items-center gap-8">

              <motion.div variants={fadeUp} className="flex flex-col gap-4">
                <h2
                  className="text-3xl md:text-4xl font-black"
                  style={{ fontFamily: 'var(--font-heading)', color: 'hsl(var(--grey-high))' }}>
                  Start with what you already have.
                </h2>
                <p className="text-base md:text-lg leading-relaxed" style={{ color: 'hsl(var(--grey-bright))' }}>
                  Our engineers survey your site, test the existing cabling and speakers, and tell you what can be kept and what has to be replaced. You get a zone plan and a written report. No cost, and no obligation to buy anything.
                </p>
              </motion.div>

              <motion.div variants={fadeUp} className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center px-8 py-4 text-sm font-bold rounded transition-all duration-200"
                  style={{ background: 'hsl(var(--accent))', color: 'hsl(var(--accent-foreground))', letterSpacing: '0.03em' }}
                  onMouseEnter={(e) => {(e.currentTarget as HTMLElement).style.filter = 'brightness(0.88)';(e.currentTarget as HTMLElement).style.boxShadow = '0 0 32px hsl(var(--accent) / 0.5)';}}
                  onMouseLeave={(e) => {(e.currentTarget as HTMLElement).style.filter = 'none';(e.currentTarget as HTMLElement).style.boxShadow = 'none';}}>
                  Book a site assessment
                </Link>
                <Link
                  to="/technology"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 text-sm font-semibold rounded transition-all duration-200"
                  style={{ border: '1px solid hsl(var(--primary) / 0.45)', color: 'hsl(var(--primary))', background: 'hsl(var(--primary) / 0.07)' }}
                  onMouseEnter={(e) => {(e.currentTarget as HTMLElement).style.background = 'hsl(var(--primary) / 0.15)';(e.currentTarget as HTMLElement).style.borderColor = 'hsl(var(--primary) / 0.8)';}}
                  onMouseLeave={(e) => {(e.currentTarget as HTMLElement).style.background = 'hsl(var(--primary) / 0.07)';(e.currentTarget as HTMLElement).style.borderColor = 'hsl(var(--primary) / 0.45)';}}>
                  View the technology
                  <svg viewBox="0 0 16 16" fill="none" className="w-3.5 h-3.5" aria-hidden="true">
                    <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </Link>
              </motion.div>

            </motion.div>
          </div>
        </section>

        {/* ── TRACK SEAM ────────────────────────────────────────────────────── */}
        <div
          className="py-5 text-center"
          style={{ background: 'hsl(var(--surface-l0))', borderTop: '1px solid hsl(var(--white) / 0.04)' }}>
          <p className="text-xs" style={{ color: 'hsl(var(--grey-dim))' }}>
            Specifying WAVMerlaud?{' '}
            <Link to="/technology" style={{ color: 'hsl(var(--primary))' }}>
              The full technical architecture, standards documentation and integration protocols are here.
            </Link>
          </p>
        </div>

      </main>
    </>);

}