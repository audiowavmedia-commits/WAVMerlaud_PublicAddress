import { RouteObject } from 'react-router';
import { lazy, Suspense } from 'react';
import type React from 'react';
// Eager import so renderToString doesn't hit a Suspense boundary on 404 routes
// and abort to client rendering. The prod 404 page is tiny; the dev-tools
// variant stays lazy because it pulls in dev-only code we don't want in
// production bundles.
import ProdNotFoundPage from './pages/_404';

const NotFoundPage = ProdNotFoundPage;

// All pages are lazy — each ships in its own chunk so the initial JS bundle
// only contains react-vendor + motion + the router. The SSR path renders
// synchronously via renderToString so Suspense boundaries are never hit
// server-side (the server imports pages directly via ssrLoadModule).
const HomePage = lazy(() => import('./pages/index'));
const TechnologyPage = lazy(() => import('./pages/technology'));
const SolutionsPage = lazy(() => import('./pages/solutions'));
const AboutPage = lazy(() => import('./pages/about'));
const ContactPage = lazy(() => import('./pages/contact'));
const BlogPage = lazy(() => import('./pages/Blog'));
const BlogPostPage = lazy(() => import('./pages/BlogPostPage'));
const WavMerlaudFactPage = lazy(() => import('./pages/WavMerlaudFact'));
const NewsPage = lazy(() => import('./pages/news'));
const PrivacyPage = lazy(() => import('./pages/privacy'));
const TermsPage = lazy(() => import('./pages/terms'));

// Minimal fallback shown while a lazy page chunk loads on the client.
// Keeps the header/footer visible (they're in RootLayout, outside Suspense).
function PageLoader() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center" aria-hidden="true">
      <div className="w-6 h-6 rounded-full border-2 animate-spin"
        style={{ borderColor: 'hsl(var(--primary) / 0.25)', borderTopColor: 'hsl(var(--primary))' }} />
    </div>
  );
}

function Lazy({ children }: { children: React.ReactNode }) {
  return <Suspense fallback={<PageLoader />}>{children}</Suspense>;
}

export const routes: RouteObject[] = [
  {
    path: '/news',
    element: <Lazy><NewsPage /></Lazy>,
  },
  {
    path: '/',
    element: <Lazy><HomePage /></Lazy>,
  },
  {
    path: '/technology',
    element: <Lazy><TechnologyPage /></Lazy>,
  },
  {
    path: '/solutions',
    element: <Lazy><SolutionsPage /></Lazy>,
  },
  {
    path: '/spaces',
    element: <Lazy><SolutionsPage /></Lazy>,
  },
  {
    path: '/about',
    element: <Lazy><AboutPage /></Lazy>,
  },
  {
    path: '/contact',
    element: <Lazy><ContactPage /></Lazy>,
  },
  {
    path: '/blog',
    element: <Lazy><BlogPage /></Lazy>,
  },
  {
    path: '/blog/:slug',
    element: <Lazy><BlogPostPage /></Lazy>,
  },
  // Explicit static routes for blog posts — required so the SEO scanner
  // can resolve these paths (dynamic /blog/:slug is excluded from auto-sync).
  {
    path: '/blog/ip-pa-systems-transport-hubs',
    element: <Lazy><BlogPostPage /></Lazy>,
  },
  {
    path: '/blog/en54-16-voice-alarm-compliance-guide',
    element: <Lazy><BlogPostPage /></Lazy>,
  },
  {
    path: '/blog/ip-public-address-vs-traditional-pa',
    element: <Lazy><BlogPostPage /></Lazy>,
  },
  {
    path: '/about/wav-merlaud',
    element: <Lazy><WavMerlaudFactPage /></Lazy>,
  },
  {
    path: '/privacy',
    element: <Lazy><PrivacyPage /></Lazy>,
  },
  {
    path: '/terms',
    element: <Lazy><TermsPage /></Lazy>,
  },
  {
    id: 'airo-not-found',
    path: '*',
    element: <NotFoundPage />,
  },
];

// Types for type-safe navigation
export type Path = '/' | '/technology' | '/solutions' | '/about' | '/contact' | '/blog' | `/blog/${string}`;

export type Params = Record<string, string | undefined>;
