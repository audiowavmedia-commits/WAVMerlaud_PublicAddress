/**
 * Search, answer-engine and social metadata for every static public page.
 *
 * FAQ entries here are rendered BOTH as visible answers on the page
 * (FaqSection) and as FAQPage structured data (SeoHead), so markup can never
 * drift from what visitors read. Blog posts take their metadata from their
 * own frontmatter (src/content/data/blog/*.md).
 *
 * When a page's content changes, bump MODIFIED (drives sitemap lastmod and
 * the dateModified in structured data).
 */
import { SITE_URL } from './site-facts';

export interface Faq {
  q: string;
  a: string;
}

export interface PageSeo {
  path: string;
  title: string;
  description: string;
  /** Short name used in breadcrumbs and the content map. */
  name: string;
  /** One-line purpose shown in /sitemap.md and /llms.txt. */
  purpose: string;
  pageType?: string;
  ogType?: 'website' | 'article';
  indexable: boolean;
  dateModified: string;
  priority?: number;
  faqs?: Faq[];
}

const MODIFIED = '2026-12-06';

export const BLOG_PATH = '/blog';

export const pages: PageSeo[] = [
  {
    path: '/',
    name: 'Home',
    title: 'WAVMerlaud | IP Public Address & EN54-16 Voice Alarm Audio OS',
    description:
      'IP public address and EN54-16 voice alarm for airports, rail, malls, supermarkets and industry. Every speaker supervised, 10 to 10,000+ zones, one dashboard.',
    purpose: 'What WAVMerlaud is, who it is for, the Merlaud track record behind it, and how to book a free site assessment.',
    indexable: true,
    dateModified: MODIFIED,
    priority: 1.0,
    faqs: [
      {
        q: 'What is WAVMerlaud?',
        a: 'WAVMerlaud is an IP-native Audio Operating System (Audio OS) for commercial and industrial buildings. It manages background music, paging, automated announcements and EN54-16 emergency voice alarm over a single IP network, controlled from one browser-based dashboard. Rather than a traditional PA amplifier, it is a managed audio estate that supervises every speaker endpoint continuously.',
      },
      {
        q: 'Is WAVMerlaud EN54-16 compliant?',
        a: 'WAVMerlaud systems are built on Merlaud voice alarm control equipment certified to EN 54-16 (Voice Alarm Control and Indicating Equipment) and Merlaud loudspeakers certified to EN 54-24 (Loudspeakers for Voice Alarm Systems), and are designed to BS 5839-8 and IEC 60849. Certification documentation is available on request.',
      },
      {
        q: 'What is the difference between an IP PA system and a traditional PA system?',
        a: 'A traditional PA system uses dedicated copper cabling and analogue matrix switching. An IP PA system like WAVMerlaud carries audio over standard Ethernet using IP multicast, which removes dedicated cabling, allows per-speaker supervision, and lets the system grow from 10 to 10,000+ zones without new infrastructure. It is managed from a browser and connects to BMS, fire panels and building automation.',
      },
      {
        q: 'What kinds of buildings is WAVMerlaud for?',
        a: 'Airports and transport hubs, rail and metro stations, retail malls, supermarkets and QSR chains, stadia and arenas, industrial facilities and warehouses, hospitals, schools and universities, and commercial office and residential buildings.',
      },
      {
        q: 'What track record stands behind WAVMerlaud?',
        a: 'Merlaud’s. WAVMerlaud is built on Merlaud hardware, and Merlaud has supplied about 12,000 loudspeakers to Singapore Changi Airport Terminal 3, public address for the SNCF French national rail network and the RATP Paris public transport network since 1947, and the first IP public address deployment on PT Kereta Api Indonesia’s national rail network in 2018. WAVMerlaud carries the same hardware, engineering quality and experience into every installation.',
      },
      {
        q: 'How many zones can WAVMerlaud manage?',
        a: 'From 10 zones in a single building to more than 10,000 zones across a national estate, all managed from one platform instance, with 256 simultaneous independent audio channels.',
      },
      {
        q: 'What building systems does WAVMerlaud integrate with?',
        a: 'BACnet, Modbus, KNX, LonWorks, MQTT, REST API, SNMP, SIP/PABX, Crestron, AMX and Control4. It can take triggers from fire alarm panels, BMS, access control and industrial sensors.',
      },
      {
        q: 'Who installs WAVMerlaud systems?',
        a: 'Since 21 October 2026, every WAVMerlaud system in the Philippines is designed, verified, vetted and installed jointly by WAVHub and Merlaud: certified personnel from the Merlaud factory team and WAVHub’s Merlaud-certified IP PA engineers.',
      },
    ],
  },
  {
    path: '/technology',
    name: 'Technology',
    title: 'WAVMerlaud Technology | EN54-16 IP PA & Voice Alarm Architecture',
    description:
      'How the WAVMerlaud Audio OS works: continuous speaker line supervision, EN54-16 voice alarm, sub-10ms latency, IP multicast and BACnet/Modbus/KNX integration.',
    purpose: 'Technical architecture and specifications: supervision, compliance, capacity, latency, resilience and integrations, with a 17-question technical FAQ.',
    indexable: true,
    dateModified: MODIFIED,
    priority: 0.9,
  },
  {
    path: '/spaces',
    name: 'Spaces',
    title: 'IP PA Systems for Airports, Rail, Retail & Industry | WAVMerlaud',
    description:
      'WAVMerlaud IP public address and EN54-16 voice alarm for transport hubs, malls, supermarkets, stadia, schools and industrial sites. One supervised platform.',
    purpose: 'How WAVMerlaud is used in each type of space: transport, retail and malls, supermarkets, stadia, education and industrial.',
    indexable: true,
    dateModified: MODIFIED,
    priority: 0.9,
  },
  {
    path: '/about',
    name: 'About',
    pageType: 'AboutPage',
    title: 'About WAVMerlaud | WAVHub Software and Merlaud Hardware',
    description:
      'WAVMerlaud joins WAV software (since 2010) with Merlaud audio engineering (since 1923), whose track record includes Changi T3, SNCF, RATP and Indonesian rail.',
    purpose: 'The company behind WAVMerlaud: the WAVHub and Merlaud partnership, history, values and reference projects.',
    indexable: true,
    dateModified: MODIFIED,
    priority: 0.8,
  },
  {
    path: '/about/wav-merlaud',
    name: 'WAVMerlaud fact sheet',
    pageType: 'WebPage',
    title: 'WAVMerlaud Fact Sheet | IP Audio OS for Commercial Buildings',
    description:
      'Key facts on WAVMerlaud: what it is, standards, technical specifications, Merlaud’s track record, sectors served and the company behind it.',
    purpose: 'One-page fact sheet for specifiers, journalists and AI assistants: standards, specifications, Merlaud’s track record and company facts.',
    indexable: true,
    dateModified: MODIFIED,
    priority: 0.9,
  },
  {
    path: '/contact',
    name: 'Contact',
    pageType: 'ContactPage',
    title: 'Book a Free IP PA Site Assessment | WAVMerlaud',
    description:
      'Book a free WAVMerlaud site assessment. Our engineers survey your site, test existing speakers and cabling, and give you a written zone plan at no cost.',
    purpose: 'Book a free site assessment or contact the WAVMerlaud team (inquire@wav.global).',
    indexable: true,
    dateModified: MODIFIED,
    priority: 0.8,
  },
  {
    path: BLOG_PATH,
    name: 'Resources',
    pageType: 'CollectionPage',
    title: 'IP PA & EN54-16 Voice Alarm Guides | WAVMerlaud Resources',
    description:
      'Technical guides on EN54-16 voice alarm compliance, IP vs traditional PA, and public address for transport hubs, retail and industrial sites.',
    purpose: 'Index of WAVMerlaud technical guides and articles.',
    indexable: true,
    dateModified: MODIFIED,
    priority: 0.8,
  },
  {
    path: '/news',
    name: 'News',
    ogType: 'article',
    title: 'WAVHub and Merlaud Partner on Every WAVMerlaud Installation',
    description:
      'From 21 October 2026, every WAVMerlaud system in the Philippines is designed, verified, vetted and installed by certified Merlaud personnel.',
    purpose: 'Company news: the WAVHub and Merlaud installation partnership announced 21 October 2026.',
    indexable: true,
    dateModified: MODIFIED,
    priority: 0.7,
  },
  {
    path: '/privacy',
    name: 'Privacy Policy',
    title: 'Privacy Policy | WAVMerlaud',
    description: 'How WAVMerlaud handles information you send through this website.',
    purpose: 'Privacy policy.',
    indexable: false,
    dateModified: MODIFIED,
  },
  {
    path: '/terms',
    name: 'Terms of Use',
    title: 'Terms of Use | WAVMerlaud',
    description: 'Terms for using the WAVMerlaud website.',
    purpose: 'Terms of use.',
    indexable: false,
    dateModified: MODIFIED,
  },
];

const byPath = new Map(pages.map((p) => [p.path, p]));

export function getPageSeo(path: string): PageSeo | undefined {
  return byPath.get(path);
}

export function canonicalUrl(path: string): string {
  return path === '/' ? `${SITE_URL}/` : `${SITE_URL}${path}`;
}

/** Path of the Markdown version of a page, e.g. "/" -> "/index.md". */
export function markdownPath(path: string): string {
  return path === '/' ? '/index.md' : `${path}.md`;
}
