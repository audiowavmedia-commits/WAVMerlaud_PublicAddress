import React, { useRef, useState, type FormEvent } from 'react';
import { Link } from 'react-router';
import { Helmet } from '@dr.pogodin/react-helmet';
import { motion, useInView } from 'motion/react';
import { contact } from 'virtual:content';

const site = 'https://wavmerlaud.com';

type FormStatus = 'idle' | 'sending' | 'success' | 'error';

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: 'easeOut' as const } },
};
const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.09 } } };

// ─── Signal wave bg ───────────────────────────────────────────────────────────
function SignalWave({ color, delay = 0, amplitude = 1 }: { color: string; delay?: number; amplitude?: number }) {
  const pts = Array.from({ length: 120 }, (_, i) => {
    const x = (i / 119) * 100;
    const y = 50 + Math.sin((i / 119) * Math.PI * 10) * 28 * amplitude * Math.sin((i / 119) * Math.PI);
    return `${x},${y}`;
  }).join(' ');
  return (
    <motion.polyline points={pts} fill="none" stroke={color} strokeWidth="0.6"
      initial={{ pathLength: 0, opacity: 0 }} animate={{ pathLength: 1, opacity: 1 }}
      transition={{ duration: 2.4, delay, ease: 'easeInOut' as const }} />
  );
}

// ─── Waveform divider ─────────────────────────────────────────────────────────
function WaveDivider() {
  const pts = Array.from({ length: 80 }, (_, i) => {
    const x = (i / 79) * 100;
    const y = 50 + Math.sin((i / 79) * Math.PI * 10) * 22 * Math.sin((i / 79) * Math.PI);
    return `${x},${y}`;
  }).join(' ');
  return (
    <div className="w-full overflow-hidden" style={{ height: '40px' }}>
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="w-full h-full">
        <polyline points={pts} fill="none" stroke="hsl(var(--primary) / 0.18)" strokeWidth="0.7" />
      </svg>
    </div>
  );
}

// ─── Field wrapper ────────────────────────────────────────────────────────────
function Field({ label, required, children }: { label: string; required?: boolean; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-2">
      <label className="text-sm font-semibold" style={{ color: 'hsl(var(--foreground))' }}>
        {label}
        {required && <span className="ml-1" style={{ color: 'hsl(var(--accent))' }} aria-hidden="true">*</span>}
      </label>
      {children}
    </div>
  );
}

function fieldCss(): React.CSSProperties {
  return {
    background: 'hsl(var(--background))',
    border: '1px solid hsl(var(--border))',
    borderRadius: '0.5rem',
    color: 'hsl(var(--foreground))',
    padding: '0.75rem 1rem',
    fontSize: '0.875rem',
    width: '100%',
    outline: 'none',
    transition: 'border-color 0.15s',
  };
}

// ─── Sector icons (chrome only) ───────────────────────────────────────────────
const SECTOR_ICONS: Record<string, React.ReactElement> = {
  transport: (
    <svg viewBox="0 0 20 20" fill="none" className="w-4 h-4" aria-hidden="true">
      <path d="M2 10h16M2 10l3-3m-3 3l3 3M18 10l-3-3m3 3l-3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="10" cy="10" r="1.5" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  ),
  education: (
    <svg viewBox="0 0 20 20" fill="none" className="w-4 h-4" aria-hidden="true">
      <path d="M10 2L2 7l8 4 8-4-8-4z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M2 7v5M5 8.5v4a5 5 0 0010 0v-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  commercial: (
    <svg viewBox="0 0 20 20" fill="none" className="w-4 h-4" aria-hidden="true">
      <rect x="2" y="2" width="16" height="16" rx="2" stroke="currentColor" strokeWidth="1.5" />
      <path d="M2 8h16M8 8v10M12 8v10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  ),
  stadia: (
    <svg viewBox="0 0 20 20" fill="none" className="w-4 h-4" aria-hidden="true">
      <ellipse cx="10" cy="10" rx="7" ry="4" stroke="currentColor" strokeWidth="1.5" />
      <path d="M3 10c0 3 3 6 7 6s7-3 7-6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M10 6v8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  ),
  other: (
    <svg viewBox="0 0 20 20" fill="none" className="w-4 h-4" aria-hidden="true">
      <circle cx="10" cy="10" r="7" stroke="currentColor" strokeWidth="1.5" />
      <path d="M10 7v3l2 2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
};

// ─── Sector option ────────────────────────────────────────────────────────────
function SectorOption({ value, label, selected, onSelect }: {
  value: string; label: string; selected: boolean; onSelect: (v: string) => void;
}) {
  return (
    <button type="button" onClick={() => onSelect(value)}
      className="flex items-center gap-2.5 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-150 text-left"
      style={{
        background: selected ? 'hsl(var(--primary) / 0.12)' : 'hsl(var(--background))',
        border: `1px solid ${selected ? 'hsl(var(--primary) / 0.5)' : 'hsl(var(--border))'}`,
        color: selected ? 'hsl(var(--foreground))' : 'hsl(var(--muted-foreground))',
      }}>
      <span style={{ color: selected ? 'hsl(var(--primary))' : 'hsl(var(--muted-foreground))' }}>
        {/* eslint-disable-next-line security/detect-object-injection */}
        {SECTOR_ICONS[value] ?? SECTOR_ICONS.other}
      </span>
      <span>{label}</span>
      {selected && (
        <svg viewBox="0 0 16 16" fill="none" className="w-3.5 h-3.5 ml-auto shrink-0" aria-hidden="true">
          <path d="M3 8l3.5 3.5L13 4.5" stroke="hsl(var(--primary))" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )}
    </button>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function ContactPage() {
  const heroRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLDivElement>(null);
  const heroInView = useInView(heroRef, { once: true });
  const formInView = useInView(formRef, { once: true, margin: '-60px' });

  const [status, setStatus] = useState<FormStatus>('idle');
  const [errorMsg, setErrorMsg] = useState('');
  const [sector, setSector] = useState('');
  const [projectType, setProjectType] = useState('');

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);

    // Honeypot check
    if (formData.get('_gotcha')) return;

    const name = String(formData.get('name') ?? '').trim();
    const email = String(formData.get('email') ?? '').trim();
    const phone = String(formData.get('phone') ?? '').trim();
    const organisation = String(formData.get('organisation') ?? '').trim();
    const location = String(formData.get('location') ?? '').trim();
    const zoneCount = String(formData.get('zone_count') ?? '').trim();
    const message = String(formData.get('message') ?? '').trim();

    setStatus('sending');
    setErrorMsg('');

    try {
      // Field mapping: only the message textarea goes in messages_attributes[0].body.
      // All other fields (dropdowns, radios, checkboxes) must be added to conversation.data as { "Label": value } pairs.
      const res = await fetch('/api/contact/site-assessment', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          conversation: {
            messages_attributes: [{ body: message || 'New site assessment request' }],
            data: {
              __gd_contact_form_title: 'Book a Site Assessment',
              'Organisation': organisation,
              'Phone': phone,
              'Site location': location,
              'Sector': sector || 'Not specified',
              'Project type': projectType || 'Not specified',
              'Approximate zone count': zoneCount || 'Not specified',
            },
          },
          user: { email, name },
        }),
      });

      const json = await res.json().catch(() => ({}));
      if (json.success) {
        setStatus('success');
        form.reset();
        setSector('');
        setProjectType('');
      } else {
        throw new Error(
          res.status === 400 || res.status === 429
            ? json.error
            : 'Sorry, your request could not be sent right now. Please email us at inquire@wav.global.',
        );
      }
    } catch (err) {
      setStatus('error');
      setErrorMsg(err instanceof Error && err.message ? err.message : 'Sorry, your request could not be sent right now. Please email us at inquire@wav.global.');
    }
  }

  const url = `${site}/contact`;

  return (
    <>
      <Helmet>
        <title>Book a Free IP PA Site Assessment — WAVMerlaud Contact</title>
        <meta name="description" content="Book a free WAVMerlaud site assessment. Our engineers survey your site, test existing cabling and speakers, and deliver a zone plan and written report — no cost, no obligation. EN54-16 IP PA specialists." />
        <link rel="canonical" href={url} />
        <meta name="keywords" content="IP PA site assessment, voice alarm system consultation, EN54-16 PA system quote, WAVMerlaud contact, public address system design" />
        <meta property="og:title" content="Book a Free IP PA Site Assessment — WAVMerlaud Contact" />
        <meta property="og:description" content="Book a free WAVMerlaud site assessment. Our engineers survey your site, test existing cabling and speakers, and deliver a zone plan and written report — no cost, no obligation." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={url} />
        <meta property="og:image" content={`${site}/og-image.png`} />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:image:alt" content="Book a Free IP PA Site Assessment — WAVMerlaud" />
        <meta property="og:locale" content="en_GB" />
        <meta property="og:site_name" content="WAVMerlaud" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Book a Free IP PA Site Assessment — WAVMerlaud Contact" />
        <meta name="twitter:description" content="Book a free WAVMerlaud site assessment. Our engineers survey your site, test existing cabling and speakers, and deliver a zone plan and written report." />
        <meta name="twitter:image" content={`${site}/og-image.png`} />
        <script type="application/ld+json">{JSON.stringify({
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'ContactPage',
              '@id': `${url}#webpage`,
              name: 'Book a Free IP PA Site Assessment — WAVMerlaud Contact',
              url,
              description: 'Book a free WAVMerlaud site assessment for IP public address and EN54-16 voice alarm system design.',
              isPartOf: { '@id': `${site}/#website` },
              about: { '@id': `${site}/#organization` },
              datePublished: '2026-09-18',
              dateModified: '2026-09-29',
              speakable: { '@type': 'SpeakableSpecification', cssSelector: ['h1', 'h2'] },
              mainEntity: {
                '@type': 'Organization',
                '@id': `${site}/#organization`,
                name: 'WAVMerlaud',
                email: 'inquire@wav.global',
                contactPoint: {
                  '@type': 'ContactPoint',
                  contactType: 'sales',
                  email: 'inquire@wav.global',
                  description: 'Book a site assessment or request a technical consultation for IP Public Address and EN54-16 voice alarm system design.',
                  url,
                  availableLanguage: ['English']
                }
              }
            },
            {
              '@type': 'LocalBusiness',
              '@id': `${site}/#localbusiness`,
              name: 'WAVMerlaud',
              description: 'EN54-16 certified IP public address and voice alarm system provider.',
              url: site,
              email: 'inquire@wav.global',
              address: {
                '@type': 'PostalAddress',
                streetAddress: '118 Ulat',
                addressLocality: 'Silang',
                addressRegion: 'Cavite',
                addressCountry: 'PH'
              },
              areaServed: 'Worldwide',
              priceRange: 'Contact for pricing'
            },
            {
              '@type': 'BreadcrumbList',
              itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'Home', item: `${site}/` },
                { '@type': 'ListItem', position: 2, name: 'Contact', item: url }
              ]
            }
          ]
        }).replace(/</g, '\\u003c')}</script>
      </Helmet>

      <main>
        {/* ── HERO ─────────────────────────────────────────────────────────── */}
        <section ref={heroRef} className="relative overflow-hidden py-28 lg:py-36"
          style={{ background: 'hsl(var(--background))' }}>
          <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-20">
            <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 w-full h-full">
              <SignalWave color="hsl(var(--primary) / 0.5)" delay={0} amplitude={0.4} />
              <SignalWave color="hsl(var(--accent) / 0.25)" delay={0.7} amplitude={0.25} />
            </svg>
          </div>
          <div className="absolute inset-0 pointer-events-none" style={{
            backgroundImage: `linear-gradient(hsl(var(--primary) / 0.04) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--primary) / 0.04) 1px, transparent 1px)`,
            backgroundSize: '60px 60px',
          }} />
          <div className="absolute inset-0 pointer-events-none" style={{
            background: 'radial-gradient(ellipse 55% 60% at 50% 50%, hsl(var(--primary) / 0.07) 0%, transparent 70%)',
          }} />

          <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
            <motion.div variants={stagger} initial="hidden" animate={heroInView ? 'visible' : 'hidden'}
              className="flex flex-col items-center text-center gap-7 max-w-2xl mx-auto">
              <motion.div variants={fadeUp} className="flex items-center gap-3">
                <div className="w-8 h-px" style={{ background: 'hsl(var(--primary))' }} />
                <span className="text-xs font-semibold tracking-widest uppercase" style={{ color: 'hsl(var(--primary))' }}>
                  {contact.hero.eyebrow}
                </span>
                <div className="w-8 h-px" style={{ background: 'hsl(var(--primary))' }} />
              </motion.div>
              <motion.h1 variants={fadeUp}
                className="text-4xl md:text-5xl xl:text-6xl font-black leading-[1.05]"
                style={{ fontFamily: 'var(--font-heading)', color: 'hsl(var(--foreground))' }}>
                {contact.hero.headline}
              </motion.h1>
              <motion.p variants={fadeUp} className="text-base lg:text-lg leading-relaxed"
                style={{ color: 'hsl(var(--muted-foreground))' }}>
                {contact.hero.body}
              </motion.p>

              {/* Why contact us — inline map */}
              <motion.div variants={fadeUp} className="grid grid-cols-1 sm:grid-cols-3 gap-4 w-full mt-2">
                {contact.reasons.map((r) => (
                  <div key={r.id} className="flex flex-col gap-2 p-5 rounded-xl text-left"
                    style={{ background: 'hsl(var(--card))', border: '1px solid hsl(var(--primary) / 0.2)' }}>
                    <div className="w-2 h-2 rounded-full" style={{ background: 'hsl(var(--primary))' }} />
                    <div className="text-sm font-bold" style={{ fontFamily: 'var(--font-heading)', color: 'hsl(var(--foreground))' }}>
                      {r.title}
                    </div>
                    <p className="text-xs leading-relaxed" style={{ color: 'hsl(var(--muted-foreground))' }}>
                      {r.body}
                    </p>
                  </div>
                ))}
              </motion.div>
            </motion.div>
          </div>
        </section>

        <WaveDivider />

        {/* ── FORM + CONTACT DETAILS ────────────────────────────────────────── */}
        <section ref={formRef} className="py-24 lg:py-32" style={{ background: 'hsl(var(--muted))' }}>
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <motion.div variants={stagger} initial="hidden" animate={formInView ? 'visible' : 'hidden'}
              className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">

              {/* ── LEFT: Form ─────────────────────────────────────────────── */}
              <motion.div variants={fadeUp} className="lg:col-span-8 flex flex-col gap-6">
                <div className="rounded-2xl overflow-hidden"
                  style={{ background: 'hsl(var(--card))', border: '1px solid hsl(var(--border))' }}>

                  {/* Form header */}
                  <div className="px-5 sm:px-8 py-6 sm:py-7 border-b" style={{ borderColor: 'hsl(var(--border))' }}>
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-8 h-px" style={{ background: 'hsl(var(--primary))' }} />
                      <span className="text-xs font-semibold tracking-widest uppercase" style={{ color: 'hsl(var(--primary))' }}>
                        Site assessment request
                      </span>
                    </div>
                    <h2 className="text-2xl font-black"
                      style={{ fontFamily: 'var(--font-heading)', color: 'hsl(var(--foreground))' }}>
                      {contact.form.heading}
                    </h2>
                    <p className="text-sm mt-2 leading-relaxed" style={{ color: 'hsl(var(--muted-foreground))' }}>
                      {contact.form.subheading}
                    </p>
                  </div>

                  {/* Success state */}
                  {status === 'success' ? (
                    <div className="px-5 sm:px-8 py-12 sm:py-16 flex flex-col items-center text-center gap-6">
                      <div className="w-16 h-16 rounded-full flex items-center justify-center"
                        style={{ background: 'hsl(var(--primary) / 0.12)', border: '1px solid hsl(var(--primary) / 0.35)' }}>
                        <svg viewBox="0 0 24 24" fill="none" className="w-8 h-8" aria-hidden="true">
                          <path d="M5 13l4 4L19 7" stroke="hsl(var(--primary))" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </div>
                      <div>
                        <h3 className="text-xl font-black mb-2"
                          style={{ fontFamily: 'var(--font-heading)', color: 'hsl(var(--foreground))' }}>
                          {contact.form.successHeading}
                        </h3>
                        <p className="text-sm leading-relaxed max-w-md" style={{ color: 'hsl(var(--muted-foreground))' }}>
                          {contact.form.successBody}
                        </p>
                      </div>
                      <button onClick={() => setStatus('idle')}
                        className="text-sm font-semibold transition-colors duration-150"
                        style={{ color: 'hsl(var(--primary))' }}>
                        Submit another request
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} className="px-5 sm:px-8 py-6 sm:py-8 flex flex-col gap-6" noValidate>
                      {/* Honeypot — never included in POST body */}
                      <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off"
                        style={{ position: 'absolute', left: '-9999px' }} aria-hidden="true" />

                      {/* Name + Email */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <Field label="Full name" required>
                          <input name="name" type="text" required autoComplete="name"
                            placeholder="Jane Smith"
                            style={fieldCss()}
                            onFocus={e => { (e.target as HTMLInputElement).style.borderColor = 'hsl(var(--primary) / 0.6)'; }}
                            onBlur={e => { (e.target as HTMLInputElement).style.borderColor = 'hsl(var(--border))'; }} />
                        </Field>
                        <Field label="Work email" required>
                          <input name="email" type="email" required autoComplete="email"
                            placeholder="jane@organisation.com"
                            style={fieldCss()}
                            onFocus={e => { (e.target as HTMLInputElement).style.borderColor = 'hsl(var(--primary) / 0.6)'; }}
                            onBlur={e => { (e.target as HTMLInputElement).style.borderColor = 'hsl(var(--border))'; }} />
                        </Field>
                      </div>

                      {/* Phone + Organisation */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <Field label="Phone number">
                          <input name="phone" type="tel" autoComplete="tel"
                            placeholder="+44 (0)20 7946 0000"
                            style={fieldCss()}
                            onFocus={e => { (e.target as HTMLInputElement).style.borderColor = 'hsl(var(--primary) / 0.6)'; }}
                            onBlur={e => { (e.target as HTMLInputElement).style.borderColor = 'hsl(var(--border))'; }} />
                        </Field>
                        <Field label="Organisation">
                          <input name="organisation" type="text" autoComplete="organization"
                            placeholder="Your company or project name"
                            style={fieldCss()}
                            onFocus={e => { (e.target as HTMLInputElement).style.borderColor = 'hsl(var(--primary) / 0.6)'; }}
                            onBlur={e => { (e.target as HTMLInputElement).style.borderColor = 'hsl(var(--border))'; }} />
                        </Field>
                      </div>

                      {/* Site location */}
                      <Field label="Site location" required>
                        <input name="location" type="text" required
                          placeholder="City, country or full address"
                          style={fieldCss()}
                          onFocus={e => { (e.target as HTMLInputElement).style.borderColor = 'hsl(var(--primary) / 0.6)'; }}
                          onBlur={e => { (e.target as HTMLInputElement).style.borderColor = 'hsl(var(--border))'; }} />
                      </Field>

                      {/* Sector selector */}
                      <Field label="Sector">
                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                          {[
                            { value: 'retail-malls', label: 'Retail & Malls' },
                            { value: 'supermarkets-qsr', label: 'Supermarkets & QSR' },
                            { value: 'transport', label: 'Transport' },
                            { value: 'industrial', label: 'Industrial' },
                            { value: 'education', label: 'Education' },
                            { value: 'healthcare', label: 'Healthcare' },
                            { value: 'commercial', label: 'Offices & Mixed-Use' },
                            { value: 'stadia', label: 'Stadia & Venues' },
                            { value: 'other', label: 'Other' },
                          ].map(opt => (
                            <SectorOption key={opt.value} value={opt.value} label={opt.label}
                              selected={sector === opt.value} onSelect={setSector} />
                          ))}
                        </div>
                      </Field>

                      {/* Project type */}
                      <Field label="Project type">
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                          {[
                            { value: 'new-installation', label: 'New installation' },
                            { value: 'upgrade', label: 'Upgrade / replacement' },
                            { value: 'expansion', label: 'System expansion' },
                          ].map(opt => (
                            <button key={opt.value} type="button" onClick={() => setProjectType(opt.value)}
                              className="px-4 py-3 rounded-xl text-sm font-medium transition-all duration-150 text-left"
                              style={{
                                background: projectType === opt.value ? 'hsl(var(--accent) / 0.1)' : 'hsl(var(--background))',
                                border: `1px solid ${projectType === opt.value ? 'hsl(var(--accent) / 0.5)' : 'hsl(var(--border))'}`,
                                color: projectType === opt.value ? 'hsl(var(--foreground))' : 'hsl(var(--muted-foreground))',
                              }}>
                              {opt.label}
                            </button>
                          ))}
                        </div>
                      </Field>

                      {/* Zone count */}
                      <Field label="Approximate zone count">
                        <select name="zone_count"
                          style={{ ...fieldCss(), cursor: 'pointer' }}
                          onFocus={e => { (e.target as HTMLSelectElement).style.borderColor = 'hsl(var(--primary) / 0.6)'; }}
                          onBlur={e => { (e.target as HTMLSelectElement).style.borderColor = 'hsl(var(--border))'; }}>
                          <option value="">Select a range</option>
                          <option value="1–50">1–50 zones</option>
                          <option value="51–200">51–200 zones</option>
                          <option value="201–1000">201–1,000 zones</option>
                          <option value="1001–5000">1,001–5,000 zones</option>
                          <option value="5000+">5,000+ zones</option>
                          <option value="unknown">Not sure yet</option>
                        </select>
                      </Field>

                      {/* Message */}
                      <Field label="Additional notes">
                        <textarea name="message" rows={4}
                          placeholder="Tell us more about your project, timeline, or any specific requirements…"
                          style={{ ...fieldCss(), resize: 'vertical', minHeight: '100px' }}
                          onFocus={e => { (e.target as HTMLTextAreaElement).style.borderColor = 'hsl(var(--primary) / 0.6)'; }}
                          onBlur={e => { (e.target as HTMLTextAreaElement).style.borderColor = 'hsl(var(--border))'; }} />
                      </Field>

                      {/* Error */}
                      {status === 'error' && (
                        <div className="flex items-start gap-3 p-4 rounded-xl" role="alert"
                          style={{ background: 'hsl(var(--destructive) / 0.08)', border: '1px solid hsl(var(--destructive) / 0.3)' }}>
                          <svg viewBox="0 0 16 16" fill="none" className="w-4 h-4 mt-0.5 shrink-0" aria-hidden="true">
                            <circle cx="8" cy="8" r="6" stroke="hsl(var(--destructive))" strokeWidth="1.4" />
                            <path d="M8 5v3m0 2v.5" stroke="hsl(var(--destructive))" strokeWidth="1.6" strokeLinecap="round" />
                          </svg>
                          <p className="text-sm" style={{ color: 'hsl(var(--destructive))' }}>{errorMsg}</p>
                        </div>
                      )}

                      {/* Submit */}
                      <button type="submit" disabled={status === 'sending'}
                        className="w-full py-4 rounded-xl text-sm font-bold transition-all duration-200 flex items-center justify-center gap-2"
                        style={{
                          background: status === 'sending' ? 'hsl(var(--primary) / 0.6)' : 'hsl(var(--primary))',
                          color: 'hsl(var(--primary-foreground))',
                          cursor: status === 'sending' ? 'not-allowed' : 'pointer',
                        }}>
                        {status === 'sending' ? (
                          <>
                            <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                              <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" strokeOpacity="0.25" />
                              <path d="M12 2a10 10 0 0110 10" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                            </svg>
                            Sending…
                          </>
                        ) : (
                          <>
                            {contact.form.submitLabel}
                            <svg viewBox="0 0 16 16" fill="none" className="w-4 h-4" aria-hidden="true">
                              <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                          </>
                        )}
                      </button>

                      <p className="text-xs text-center" style={{ color: 'hsl(var(--muted-foreground))' }}>
                        {contact.form.submitNote}
                      </p>
                    </form>
                  )}
                </div>

                {/* Light offer — floor plan / zone list */}
                <div
                  className="rounded-xl p-6 flex flex-col gap-3"
                  style={{ background: 'hsl(var(--card))', border: '1px solid hsl(var(--primary) / 0.2)' }}>
                  <h3 className="text-sm font-bold" style={{ fontFamily: 'var(--font-heading)', color: 'hsl(var(--foreground))' }}>
                    {contact.lightOffer.heading}
                  </h3>
                  <p className="text-xs leading-relaxed" style={{ color: 'hsl(var(--muted-foreground))' }}>
                    {contact.lightOffer.body}
                  </p>
                  <a
                    href={`mailto:${contact.contact.email}?subject=Floor plan / zone list`}
                    className="text-xs font-semibold transition-colors duration-150"
                    style={{ color: 'hsl(var(--primary))' }}>
                    {contact.lightOffer.cta} →
                  </a>
                </div>
              </motion.div>

              {/* ── RIGHT: Contact details ──────────────────────────────────── */}
              <motion.div variants={fadeUp} className="lg:col-span-4 flex flex-col gap-6 lg:sticky lg:top-28">

                <div className="flex flex-col gap-4">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-px" style={{ background: 'hsl(var(--primary))' }} />
                    <span className="text-xs font-semibold tracking-widest uppercase" style={{ color: 'hsl(var(--primary))' }}>
                      Direct contact
                    </span>
                  </div>
                  <h2 className="text-xl font-black"
                    style={{ fontFamily: 'var(--font-heading)', color: 'hsl(var(--foreground))' }}>
                    {contact.contact.heading}
                  </h2>
                </div>

                {/* Email */}
                <div className="flex flex-col gap-3 p-5 rounded-xl"
                  style={{ background: 'hsl(var(--card))', border: '1px solid hsl(var(--border))' }}>
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
                      style={{ background: 'hsl(var(--primary) / 0.12)', border: '1px solid hsl(var(--primary) / 0.3)' }}>
                      <svg viewBox="0 0 16 16" fill="none" className="w-4 h-4" aria-hidden="true">
                        <rect x="1" y="3" width="14" height="10" rx="1.5" stroke="hsl(var(--primary))" strokeWidth="1.4" />
                        <path d="M1 5l7 5 7-5" stroke="hsl(var(--primary))" strokeWidth="1.4" strokeLinecap="round" />
                      </svg>
                    </div>
                    <span className="text-xs font-semibold uppercase tracking-wide" style={{ color: 'hsl(var(--muted-foreground))' }}>
                      Email
                    </span>
                  </div>
                  <a href={`mailto:${contact.contact.email}`}
                    className="text-sm font-semibold transition-colors duration-150"
                    style={{ color: 'hsl(var(--primary))' }}
                    onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = 'hsl(var(--foreground))'; }}
                    onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = 'hsl(var(--primary))'; }}>
                    {contact.contact.email}
                  </a>
                </div>

                {/* Address */}
                <div className="flex flex-col gap-3 p-5 rounded-xl"
                  style={{ background: 'hsl(var(--card))', border: '1px solid hsl(var(--border))' }}>
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
                      style={{ background: 'hsl(var(--muted))', border: '1px solid hsl(var(--border))' }}>
                      <svg viewBox="0 0 16 16" fill="none" className="w-4 h-4" aria-hidden="true">
                        <path d="M8 1.5a4.5 4.5 0 014.5 4.5c0 3-4.5 8.5-4.5 8.5S3.5 9 3.5 6A4.5 4.5 0 018 1.5z" stroke="hsl(var(--muted-foreground))" strokeWidth="1.4" />
                        <circle cx="8" cy="6" r="1.5" stroke="hsl(var(--muted-foreground))" strokeWidth="1.4" />
                      </svg>
                    </div>
                    <span className="text-xs font-semibold uppercase tracking-wide" style={{ color: 'hsl(var(--muted-foreground))' }}>
                      Address
                    </span>
                  </div>
                  <address className="text-sm not-italic leading-relaxed whitespace-pre-line"
                    style={{ color: 'hsl(var(--muted-foreground))' }}>
                    {contact.contact.address}
                  </address>
                </div>

                {/* Back links */}
                <div className="flex flex-col gap-2 pt-2">
                  <Link to="/solutions"
                    className="inline-flex items-center gap-2 text-sm font-medium transition-colors duration-150"
                    style={{ color: 'hsl(var(--muted-foreground))' }}
                    onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = 'hsl(var(--foreground))'; }}
                    onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = 'hsl(var(--muted-foreground))'; }}>
                    <svg viewBox="0 0 16 16" fill="none" className="w-3.5 h-3.5" aria-hidden="true">
                      <path d="M13 8H3M7 4l-4 4 4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    View sector solutions
                  </Link>
                  <Link to="/technology"
                    className="inline-flex items-center gap-2 text-sm font-medium transition-colors duration-150"
                    style={{ color: 'hsl(var(--muted-foreground))' }}
                    onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = 'hsl(var(--foreground))'; }}
                    onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = 'hsl(var(--muted-foreground))'; }}>
                    <svg viewBox="0 0 16 16" fill="none" className="w-3.5 h-3.5" aria-hidden="true">
                      <path d="M13 8H3M7 4l-4 4 4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    Explore the technology
                  </Link>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </section>
      </main>
    </>
  );
}
