import { Helmet } from '@dr.pogodin/react-helmet';
import { type ReactElement } from 'react';
import { ScrollRestoration } from 'react-router';

import HomepageSameAsJsonLd from '@/components/HomepageSameAsJsonLd';
import { FairyLightStrip, SnowflakeDrift } from '@/components/ChristmasAccents';
import Footer from '@/layouts/parts/Footer';
import Header from '@/layouts/parts/Header';
import Website from '@/layouts/Website';

/**
 * Root layout component that wraps all pages with consistent header and footer.
 *
 * To customize the header or footer, directly edit the Header.tsx and Footer.tsx
 * files in the layouts/parts directory.
 *
 * Site-wide <title> and <meta> live in the <Helmet> below. Individual pages can
 * override them by rendering their own <Helmet> — last-mounted wins.
 */
interface RootLayoutProps {
  children: ReactElement;
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <Website>
      <Helmet>
        <title>WAVMerlaud — Audio OS for Commercial & Industrial Spaces</title>
        <meta name="description" content="WAVMerlaud is the Audio OS that monitors every speaker endpoint continuously, delivers EN54-16 certified voice alarm, and manages 10 to 10,000+ zones from a single platform." />
        {/* Hreflang — single language site, canonical English */}
        <link rel="alternate" hrefLang="en" href="https://wavmerlaud.com/" />
        <link rel="alternate" hrefLang="x-default" href="https://wavmerlaud.com/" />
        {/* RSS feed discovery */}
        <link rel="alternate" type="application/rss+xml" title="WAVMerlaud IP PA Insights" href="/feed.xml" />
        {/* Default robots — pages that need noindex override this */}
        <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" />
        {/* AI crawler hint — points to the llms.txt brief */}
        <link rel="ai-txt" href="https://wavmerlaud.com/llms.txt" />
      </Helmet>
      <HomepageSameAsJsonLd />
      <ScrollRestoration />
      {/* Filipino Christmas — parol fairy lights + falling snow */}
      <FairyLightStrip />
      <SnowflakeDrift />
      <Header />
      {children}
      <Footer />
    </Website>
  );
}
