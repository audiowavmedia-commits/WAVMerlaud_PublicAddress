import { news } from 'virtual:content';
import { Helmet } from '@dr.pogodin/react-helmet';
import { Link } from 'react-router';
import { motion } from 'motion/react';

const ANNOUNCEMENT_DATE = '21 October 2026';
const CANONICAL = 'https://wavmerlaud.com/news';

const REFERENCE_PROJECTS = [
{ project: 'Singapore MRT', country: 'Singapore', detail: '60 racks serving more than 16,000 speakers across multiple underground lines, under a 10-year Ministry of Transport programme; now being upgraded to Merlaud\'s latest AVB system.' },
{ project: 'Singapore LRT', country: 'Singapore', detail: '32 racks serving more than 4,000 speakers through Merlaud\'s MAN500 matrix.' },
{ project: 'SNCF', country: 'France', detail: 'Public address supplier to the national railway.' },
{ project: 'RATP', country: 'France', detail: 'Public address supplier to the Paris underground.' },
{ project: 'Aéroports de Paris', country: 'France', detail: 'Public address supplier to the Paris airports operator.' },
{ project: 'Eiffel Tower', country: 'France', detail: 'Tailor-made EN 54 voice evacuation and general alarm system with prerecorded public safety messages.' },
{ project: 'Notre-Dame de Paris', country: 'France', detail: 'Acoustic study (reverberation measurement, 3D modelling, simulation) followed by an EN 54 voice evacuation and general alarm system.' },
{ project: 'EDF', country: 'France', detail: 'Public address supplier to the national electricity company.' }];


const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: 'easeOut' as const } }
};
const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.08 } } };

export default function NewsPage() {
  return (
    <>
      <Helmet>
        <title>WAVHub and Merlaud partner on every WAVMerlaud installation — News</title>
        <meta name="description" content="From 21 October 2026, every WAVMerlaud system in the Philippines is designed, verified, vetted and installed by certified Merlaud personnel." />
        <link rel="canonical" href={CANONICAL} />
        <meta name="keywords" content="WAVMerlaud installation, WAVHub Merlaud partnership, certified IP PA installation, EN54-16 certified installer, Philippines PA system" />
        <meta property="og:title" content="WAVHub and Merlaud partner on every WAVMerlaud installation" />
        <meta property="og:description" content="From 21 October 2026, every WAVMerlaud system in the Philippines is designed, verified, vetted and installed by certified Merlaud personnel." />
        <meta property="og:type" content="article" />
        <meta property="og:url" content={CANONICAL} />
        <meta property="og:image" content="https://wavmerlaud.com/og-image.png" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:image:alt" content="WAVHub and Merlaud — Certified Installation Partnership" />
        <meta property="og:locale" content="en_GB" />
        <meta property="article:published_time" content="2026-10-21T00:00:00Z" />
        <meta property="article:author" content="WAVMerlaud" />
        <meta property="article:section" content="News" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="WAVHub and Merlaud partner on every WAVMerlaud installation" />
        <meta name="twitter:description" content="From 21 October 2026, every WAVMerlaud system in the Philippines is designed, verified, vetted and installed by certified Merlaud personnel." />
        <meta name="twitter:image" content="https://wavmerlaud.com/og-image.png" />
        <script type="application/ld+json">{JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'NewsArticle',
            '@id': `${CANONICAL}#article`,
            headline: 'WAVHub and Merlaud partner on every WAVMerlaud installation',
            datePublished: '2026-10-21',
            dateModified: '2026-10-21',
            url: CANONICAL,
            publisher: {
              '@type': 'Organization',
              '@id': 'https://wavmerlaud.com/#organization',
              name: 'WAVMerlaud'
            },
            author: {
              '@type': 'Organization',
              name: 'WAVHub Inc.',
              url: 'https://wavhub.global/'
            },
            isPartOf: { '@id': 'https://wavmerlaud.com/#website' },
            about: { '@id': 'https://wavmerlaud.com/#organization' }
          }).replace(/</g, '\\u003c')}</script>
      </Helmet>

      <main className="overflow-x-hidden">

        {/* ── Hero band ── */}
        <section
          className="relative pt-32 pb-20"
          style={{ background: 'hsl(var(--surface-deeper))' }}>
          
          {/* Spotlight orb */}
          <div className="absolute pointer-events-none"
          style={{ top: '-20%', left: '-10%', width: '60%', height: '120%', background: 'radial-gradient(ellipse 55% 60% at 35% 48%, hsl(var(--primary) / 0.09) 0%, transparent 65%)' }} />

          <div className="relative max-w-3xl mx-auto px-6 lg:px-8">
            <motion.div
              initial="hidden" animate="visible" variants={stagger}
              className="flex flex-col gap-6">
              
              {/* Eyebrow */}
              <motion.div variants={fadeUp} className="flex items-center gap-3">
                <div className="w-8 h-px" style={{ background: 'hsl(var(--primary))' }} />
                <span className="text-xs font-semibold tracking-widest uppercase" style={{ color: 'hsl(var(--primary))' }}>
                  News · Announcement
                </span>
              </motion.div>

              {/* Date */}
              <motion.p variants={fadeUp} className="text-sm font-mono" style={{ color: 'hsl(var(--grey-dim))' }}>
                {ANNOUNCEMENT_DATE}
              </motion.p>

              {/* Headline */}
              <motion.h1
                variants={fadeUp}
                className="text-3xl md:text-4xl font-black leading-tight"
                style={{ fontFamily: 'var(--font-heading)', color: 'hsl(var(--white-pure))' }}>
                
                WAVHub and Merlaud partner on every WAVMerlaud installation
              </motion.h1>

              {/* Lead */}
              <motion.p variants={fadeUp} className="text-base md:text-lg leading-relaxed" style={{ color: 'hsl(var(--grey-bright))' }}>
                From today, every WAVMerlaud system in the Philippines is designed, verified, vetted and installed by certified Merlaud personnel.
              </motion.p>
            </motion.div>
          </div>
        </section>

        {/* Separator */}
        <div className="w-full h-px" style={{ background: 'hsl(var(--border))' }} />

        {/* ── Body ── */}
        <section className="py-16 md:py-20" style={{ background: 'hsl(var(--background))' }}>
          <div className="max-w-3xl mx-auto px-6 lg:px-8 flex flex-col gap-12">

            {/* Dateline + opening */}
            <motion.div
              initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-60px' }}
              variants={stagger} className="flex flex-col gap-5">
              
              <motion.p variants={fadeUp} className="text-sm font-semibold" style={{ color: 'hsl(var(--grey-dim))' }}>
                SILANG, CAVITE, Philippines — 21 October 2026
              </motion.p>
              <motion.p variants={fadeUp} className="text-base leading-relaxed" style={{ color: 'hsl(var(--grey-bright))' }}>Starting today, every WAVMerlaud installation is designed and delivered in close collaboration between WAVHub and Merlaud (Huayin/HY), the French public address and voice alarm manufacturer founded in 1923.

              </motion.p>
              <motion.p variants={fadeUp} className="text-base leading-relaxed" style={{ color: 'hsl(var(--grey-bright))' }}>
                Each project is now designed, verified, vetted and installed by certified Merlaud personnel, drawn from both the Merlaud factory team and WAVHub's own Merlaud-certified IP PA personnel. Philippine clients get the same engineering standard Merlaud brings to airports, metros and national railways in Singapore and France.
              </motion.p>
            </motion.div>

            {/* ── Four checkpoints ── */}
            <motion.div
              initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-60px' }}
              variants={stagger} className="flex flex-col gap-4">
              
              <motion.h2 variants={fadeUp} className="text-xl font-bold" style={{ fontFamily: 'var(--font-heading)', color: 'hsl(var(--white-pure))' }}>
                What changes for clients
              </motion.h2>
              <motion.p variants={fadeUp} className="text-sm" style={{ color: 'hsl(var(--grey-mid))' }}>
                Every WAVMerlaud system now passes four checkpoints before it goes live.
              </motion.p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-2">
                {news.CHECKPOINTS.map((cp) =>
                <motion.div
                  key={cp.num}
                  variants={fadeUp}
                  className="relative flex flex-col gap-3 p-5 rounded-xl overflow-hidden"
                  style={{
                    background: 'hsl(var(--white) / 0.03)',
                    border: '1px solid hsl(var(--white) / 0.08)'
                  }}>
                  
                    <div className="absolute top-0 left-0 right-0 h-px pointer-events-none"
                  style={{ background: 'linear-gradient(90deg, transparent 10%, hsl(var(--primary) / 0.22) 50%, transparent 90%)' }} />
                    <div className="flex items-center gap-3">
                      <span className="text-xs font-mono font-bold px-2 py-0.5 rounded"
                    style={{ background: 'hsl(var(--primary) / 0.12)', color: 'hsl(var(--primary))', border: '1px solid hsl(var(--primary) / 0.25)' }}>
                        {cp.num}
                      </span>
                      <span className="text-sm font-bold" style={{ color: 'hsl(var(--primary))' }}>
                        {cp.label}
                      </span>
                    </div>
                    <p className="text-sm leading-relaxed" style={{ color: 'hsl(var(--grey-mid))' }}>
                      {cp.detail}
                    </p>
                  </motion.div>
                )}
              </div>

              <motion.p variants={fadeUp} className="text-base leading-relaxed pt-2" style={{ color: 'hsl(var(--grey-bright))' }}>
                WAVHub remains the client's single point of contact in the Philippines, from the first site visit through to ongoing support.
              </motion.p>
            </motion.div>

            {/* ── Reference projects table ── */}
            <motion.div
              initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-60px' }}
              variants={stagger} className="flex flex-col gap-4">
              
              <motion.h2 variants={fadeUp} className="text-xl font-bold" style={{ fontFamily: 'var(--font-heading)', color: 'hsl(var(--white-pure))' }}>
                A global record behind every project
              </motion.h2>
              <motion.p variants={fadeUp} className="text-base leading-relaxed" style={{ color: 'hsl(var(--grey-bright))' }}>
                Merlaud systems already run some of the world's most demanding public spaces. Singapore's MRT and LRT networks alone carry more than 20,000 Merlaud-driven speakers.
              </motion.p>

              {/* Table */}
              <motion.div
                variants={fadeUp}
                className="rounded-xl overflow-hidden"
                style={{ border: '1px solid hsl(var(--white) / 0.08)' }}>
                
                {/* Header row — hidden on mobile, shown on sm+ */}
                <div className="hidden sm:grid sm:grid-cols-[1fr_auto_2fr] gap-4 px-5 py-3"
                style={{ background: 'hsl(var(--white) / 0.05)', borderBottom: '1px solid hsl(var(--white) / 0.08)' }}>
                  <span className="text-xs font-bold uppercase tracking-wider" style={{ color: 'hsl(var(--grey-dim))' }}>Project</span>
                  <span className="text-xs font-bold uppercase tracking-wider" style={{ color: 'hsl(var(--grey-dim))' }}>Country</span>
                  <span className="text-xs font-bold uppercase tracking-wider" style={{ color: 'hsl(var(--grey-dim))' }}>What Merlaud delivered</span>
                </div>
                {REFERENCE_PROJECTS.map((row, i) =>
                <div
                  key={row.project}
                  className="flex flex-col gap-1 sm:grid sm:grid-cols-[1fr_auto_2fr] sm:gap-4 px-5 py-4"
                  style={{
                    borderBottom: i < REFERENCE_PROJECTS.length - 1 ? '1px solid hsl(var(--white) / 0.05)' : 'none',
                    background: i % 2 === 0 ? 'transparent' : 'hsl(var(--white) / 0.015)'
                  }}>
                    <span className="text-sm font-semibold" style={{ color: 'hsl(var(--grey-high))' }}>{row.project}</span>
                    <span className="text-xs sm:text-sm" style={{ color: 'hsl(var(--grey-mid))' }}>{row.country}</span>
                    <span className="text-sm leading-relaxed" style={{ color: 'hsl(var(--grey-mid))' }}>{row.detail}</span>
                  </div>
                )}
              </motion.div>
            </motion.div>

            {/* ── Standards ── */}
            <motion.div
              initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-60px' }}
              variants={stagger} className="flex flex-col gap-4">
              
              <motion.h2 variants={fadeUp} className="text-xl font-bold" style={{ fontFamily: 'var(--font-heading)', color: 'hsl(var(--white-pure))' }}>
                The standards behind the work
              </motion.h2>
              <motion.p variants={fadeUp} className="text-base leading-relaxed" style={{ color: 'hsl(var(--grey-bright))' }}>
                Merlaud's quality management system is certified to ISO 9001:2015, and its voice alarm and evacuation equipment is built to EN 54-16, the European standard for voice alarm control equipment. Merlaud also runs its own technical training centre, CEFOM, covering installation, maintenance, room acoustics and applicable standards.
              </motion.p>
            </motion.div>

            {/* ── Pull quote ── */}
            <motion.blockquote
              initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-60px' }}
              variants={fadeUp}
              className="relative pl-6 py-1"
              style={{ borderLeft: '3px solid hsl(var(--primary))' }}>
              
              <p className="text-base md:text-lg italic leading-relaxed" style={{ color: 'hsl(var(--grey-bright))' }}>
                "Our clients run airports, terminals, malls and factories where the PA system is also the evacuation system. Working directly with Merlaud's certified engineers means every building we hand over meets the same standard as Singapore's metro."
              </p>
              <footer className="mt-3 text-sm font-semibold" style={{ color: 'hsl(var(--primary))' }}>Carlos Hinolan, CEO, CTO WAVHub

              </footer>
            </motion.blockquote>

            {/* ── CTA ── */}
            <motion.div
              initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-60px' }}
              variants={fadeUp}
              className="relative flex flex-col sm:flex-row items-start sm:items-center gap-5 p-6 rounded-xl overflow-hidden"
              style={{
                background: 'hsl(var(--white) / 0.03)',
                border: '1px solid hsl(var(--accent) / 0.25)'
              }}>
              
              <div className="absolute top-0 left-0 right-0 h-px pointer-events-none"
              style={{ background: 'linear-gradient(90deg, transparent 10%, hsl(var(--accent) / 0.30) 50%, transparent 90%)' }} />
              <p className="text-sm leading-relaxed flex-1" style={{ color: 'hsl(var(--grey-bright))' }}>
                Planning a PA or voice alarm upgrade? Book a free site assessment with WAVHub and Merlaud.
              </p>
              <Link
                to="/contact"
                className="shrink-0 inline-flex items-center px-6 py-3 text-sm font-bold rounded transition-all duration-200"
                style={{ background: 'hsl(var(--accent))', color: 'hsl(var(--accent-foreground))' }}
                onMouseEnter={(e) => {(e.currentTarget as HTMLElement).style.filter = 'brightness(0.88)';}}
                onMouseLeave={(e) => {(e.currentTarget as HTMLElement).style.filter = 'none';}}>
                
                Book a site assessment
              </Link>
            </motion.div>

            {/* ── About section ── */}
            <motion.div
              initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-60px' }}
              variants={stagger}
              className="flex flex-col gap-4 pt-4"
              style={{ borderTop: '1px solid hsl(var(--white) / 0.07)' }}>
              
              <motion.div variants={fadeUp} className="flex flex-col gap-1.5">
                <span className="text-xs font-bold uppercase tracking-wider" style={{ color: 'hsl(var(--grey-dim))' }}>About WAVHub</span>
                <p className="text-sm leading-relaxed" style={{ color: 'hsl(var(--grey-mid))' }}>
                  WAVHub Inc. is a Philippine audio company behind the WAVDesk programmatic audio network, the WAVFlow6 NXT music-for-business service and the WAVMerlaud commercial and industrial public address line.{' '}
                  <a href="https://wavhub.global/" target="_blank" rel="noopener noreferrer"
                  className="underline underline-offset-2 transition-colors duration-150"
                  style={{ color: 'hsl(var(--primary))' }}>
                    wavhub.global
                  </a>
                </p>
              </motion.div>
              <motion.div variants={fadeUp} className="flex flex-col gap-1.5">
                <span className="text-xs font-bold uppercase tracking-wider" style={{ color: 'hsl(var(--grey-dim))' }}>About Merlaud</span>
                <p className="text-sm leading-relaxed" style={{ color: 'hsl(var(--grey-mid))' }}>
                  Founded in 1923, Merlaud designs and manufactures public address and voice alarm equipment in France. Its clients include SNCF, RATP, Aéroports de Paris and EDF, and its systems serve Singapore's MRT and LRT networks.{' '}
                  <a href="https://merlaud.fr/" target="_blank" rel="noopener noreferrer"
                  className="underline underline-offset-2 transition-colors duration-150"
                  style={{ color: 'hsl(var(--primary))' }}>
                    merlaud.fr
                  </a>
                </p>
              </motion.div>
              <motion.div variants={fadeUp}>
                <p className="text-xs" style={{ color: 'hsl(var(--grey-dim))' }}>
                  Media and project enquiries: WAVHub Inc., 118 Brgy. Ulat, Silang, Cavite 4118, Philippines ·{' '}
                  <a href="mailto:caloy.hinolan@wav.global"
                  className="underline underline-offset-2"
                  style={{ color: 'hsl(var(--grey-mid))' }}>
                    caloy.hinolan@wav.global
                  </a>
                </p>
              </motion.div>
            </motion.div>

            {/* ── Footer note ── */}
            <motion.p
              initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="text-xs text-center pt-2"
              style={{ color: 'hsl(var(--grey-dim))' }}>
              
              WAVMerlaud is a collaboration between WAVHub Inc. and Merlaud. © 2026 WAVHub™
            </motion.p>

          </div>
        </section>

      </main>
    </>);

}