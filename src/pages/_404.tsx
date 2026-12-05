import { Link } from '../router';
import { Helmet } from '@dr.pogodin/react-helmet';

export default function NotFoundPage() {
  return (
    <>
      <Helmet>
        <title>Page Not Found – WAVMerlaud</title>
        <meta name="description" content="The page you're looking for doesn't exist or has been moved." />
        <link rel="canonical" href="https://wavmerlaud.com/404" />
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>
      <div className="min-h-screen flex items-center justify-center" style={{ background: 'hsl(var(--background))' }}>
        <div className="container mx-auto px-4 max-w-2xl text-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-6xl font-bold" style={{ color: 'hsl(var(--primary))' }}>404</h1>
              <h2 className="text-2xl font-semibold" style={{ color: 'hsl(var(--foreground))' }}>
                Page Not Found
              </h2>
              <p style={{ color: 'hsl(var(--muted-foreground))' }}>
                Sorry, the page you're looking for doesn't exist or has been moved.
              </p>
            </div>
            <div className="flex justify-center gap-4">
              <Link to="/">
                <button
                  className="px-8 py-3 font-semibold rounded-lg transition-all duration-200"
                  style={{ background: 'hsl(var(--primary))', color: 'hsl(var(--primary-foreground))' }}
                  onMouseEnter={e => { (e.currentTarget as HTMLElement).style.filter = 'brightness(0.88)'; }}
                  onMouseLeave={e => { (e.currentTarget as HTMLElement).style.filter = 'none'; }}>
                  Go Home
                </button>
              </Link>
              <button
                className="px-8 py-3 font-semibold rounded-lg transition-all duration-200"
                style={{ border: '1px solid hsl(var(--primary) / 0.5)', color: 'hsl(var(--primary))' }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = 'hsl(var(--primary) / 0.1)'; }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = 'transparent'; }}
                onClick={() => window.history.back()}>
                Go Back
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
