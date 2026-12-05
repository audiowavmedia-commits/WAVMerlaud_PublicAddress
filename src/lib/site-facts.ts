/**
 * Single source of truth for WAVMerlaud's public business facts.
 *
 * Every page's structured data, /llms.txt and the Markdown pages read from
 * here, so search engines and AI answer engines see one consistent entity.
 * Change a fact here and it changes everywhere.
 *
 * Facts are taken from what the site already publishes (footer, contact page,
 * about and news pages) as of 2026-12-06.
 */
export const SITE_URL = 'https://wavmerlaud.com';

export const business = {
  name: 'WAVMerlaud',
  alternateNames: ['WAV Merlaud', 'WAVMerlaud Audio OS'],
  tagline: 'The Audio OS for Commercial & Industrial Spaces',
  description:
    'WAVMerlaud is the Audio OS for commercial and industrial spaces: an IP public address and EN54-16 voice alarm platform that supervises every speaker continuously, reports faults in real time, and manages 10 to 10,000+ zones from one browser dashboard. It combines WAV IP audio software (since 2010) with Merlaud audio hardware (since 1923, Bordeaux, France), and carries Merlaud’s track record: about 12,000 loudspeakers at Singapore Changi Airport Terminal 3, SNCF and RATP in France, and Indonesia’s national rail network.',
  email: 'inquire@wav.global',
  operator: {
    name: 'WAVHub Inc.',
    url: 'https://wavhub.global',
  },
  partner: {
    name: 'Merlaud',
    foundingDate: '1923',
    foundingLocation: 'Bordeaux, France',
    /** Wording confirmed by the owner, 2026-12-06. */
    status: 'exclusive partner and authorized distributor and integrator of Merlaud in the Philippines',
  },
  address: {
    street: '118 Ulat',
    locality: 'Silang',
    region: 'Cavite',
    country: 'PH',
    display: '118 Ulat, Silang, Cavite, Philippines',
  },
  serviceArea: 'Philippines and international projects',
  logo: `${SITE_URL}/brand/wavmerlaud-logo.jpg`,
  image: `${SITE_URL}/og-image.jpg`,
} as const;

export const ORG_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;
export const PLATFORM_ID = `${SITE_URL}/#audio-os`;

/** The one business entity, emitted identically on every page. */
export function organizationNode(): Record<string, unknown> {
  return {
    '@type': ['Organization', 'LocalBusiness'],
    '@id': ORG_ID,
    name: business.name,
    alternateName: business.alternateNames,
    slogan: business.tagline,
    description: business.description,
    url: `${SITE_URL}/`,
    logo: { '@type': 'ImageObject', url: business.logo, width: 512, height: 512 },
    image: business.image,
    email: business.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: business.address.street,
      addressLocality: business.address.locality,
      addressRegion: business.address.region,
      addressCountry: business.address.country,
    },
    areaServed: 'Worldwide',
    parentOrganization: {
      '@type': 'Organization',
      name: business.operator.name,
      url: business.operator.url,
    },
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'sales',
      email: business.email,
      url: `${SITE_URL}/contact`,
      availableLanguage: ['English', 'Filipino'],
    },
    knowsAbout: [
      'IP public address systems',
      'EN 54-16 voice alarm (VACIE)',
      'EN 54-24 loudspeakers',
      'Public address and voice alarm (PAVA)',
      'Speaker line supervision',
      'Multi-zone audio management',
      'Building management system integration',
      'Background music and paging for retail and transport',
    ],
  };
}

export function websiteNode(): Record<string, unknown> {
  return {
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    name: business.name,
    url: `${SITE_URL}/`,
    inLanguage: 'en',
    publisher: { '@id': ORG_ID },
  };
}

/** The product, described once and referenced from the home and technology pages. */
export function platformNode(): Record<string, unknown> {
  return {
    '@type': 'Service',
    '@id': PLATFORM_ID,
    name: 'WAVMerlaud Audio OS',
    serviceType: 'IP public address and voice alarm system',
    provider: { '@id': ORG_ID },
    areaServed: 'Worldwide',
    url: `${SITE_URL}/technology`,
    description:
      'IP public address and voice alarm platform for commercial and industrial buildings: background music, paging, scheduled announcements and EN54-16 voice alarm over one IP network, with continuous per-speaker line supervision and browser-based management of 10 to 10,000+ zones. Designed, verified and installed by Merlaud-certified personnel from WAVHub and the Merlaud factory team.',
  };
}
