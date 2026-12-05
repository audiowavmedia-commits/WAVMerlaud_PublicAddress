import { useState, useEffect } from 'react';
import { MaligayangPasko } from '@/components/ChristmasAccents';
import { Link, useLocation } from 'react-router';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const navLinks = [
  { label: 'News', href: '/news' },
  { label: 'Home', href: '/' },
  { label: 'Technology', href: '/technology' },
  { label: 'Spaces', href: '/spaces' },
  { label: 'About', href: '/about' },
  { label: 'Resources', href: '/blog' },
  { label: 'Contact', href: '/contact' },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  return (
    <header
      className="fixed left-0 right-0 z-50 transition-all duration-300"
      style={{
        top: '22px',
        background: scrolled
          ? `hsl(var(--surface-header-blur) / 0.97)`
          : `hsl(var(--surface-header-blur) / 0.85)`,
        borderBottom: scrolled ? '1px solid hsl(var(--border))' : '1px solid transparent',
        backdropFilter: 'blur(12px)',
      }}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between" style={{ height: '72px' }}>
          {/* WAVMerlaud logo — sizes locked: desktop maxHeight 68px / maxWidth 306px; mobile same via inline style */}
          <Link to="/" className="flex items-center shrink-0">
            <img
              src="/airo-assets/images/logo/horizontal/light"
              alt="WAVMerlaud"
              className="block h-auto w-auto object-contain"
              style={{ maxHeight: '68px', maxWidth: '306px' }}
              decoding="async"
              fetchPriority="high"
            />
          </Link>

          {/* Desktop Nav */}
          <nav aria-label="Main navigation" className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                prefetch="intent"
                className="text-sm font-medium transition-colors duration-200"
                style={{
                  color: (location.pathname === link.href || (link.href === '/spaces' && location.pathname === '/solutions'))
                    ? 'hsl(var(--primary))'
                    : 'hsl(var(--muted-foreground))',
                  letterSpacing: '0.02em',
                }}
                onMouseEnter={(e) => {
                  const isActive = location.pathname === link.href || (link.href === '/spaces' && location.pathname === '/solutions');
                  if (!isActive) {
                    (e.target as HTMLElement).style.color = 'hsl(var(--foreground))';
                  }
                }}
                onMouseLeave={(e) => {
                  const isActive = location.pathname === link.href || (link.href === '/spaces' && location.pathname === '/solutions');
                  if (!isActive) {
                    (e.target as HTMLElement).style.color = 'hsl(var(--muted-foreground))';
                  }
                }}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* WAVDesk logo — links to About page (partnership section) */}
          <Link
            to="/about"
            className="hidden md:flex items-center shrink-0"
            aria-label="WAVDesk — part of the WAVHub × Merlaud partnership"
          >
          {/* WAVDesk logo — sizes locked: maxHeight 32px / maxWidth 56px */}
            <img
              src="/airo-assets/images/components/nav/wavdesk-logo"
              alt="WAVDesk"
              className="block h-auto w-auto object-contain"
              style={{ maxHeight: '32px', maxWidth: '56px' }}
              decoding="async"
              fetchPriority="high"
            />
          </Link>

          {/* Maligayang Pasko — whisper greeting, desktop only */}
          <div className="hidden md:flex">
            <MaligayangPasko />
          </div>

          {/* CTA + Mobile Toggle */}
          <div className="flex items-center gap-4">
            <Link
              to="/contact"
              className="hidden md:inline-flex items-center whitespace-nowrap px-5 py-2.5 text-sm font-semibold rounded transition-all duration-200"
              style={{
                background: 'hsl(var(--accent))',
                color: 'hsl(var(--accent-foreground))',
                letterSpacing: '0.02em',
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.filter = 'brightness(0.88)';
                (e.currentTarget as HTMLElement).style.boxShadow = '0 0 20px hsl(var(--accent) / 0.4)';
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.filter = 'none';
                (e.currentTarget as HTMLElement).style.boxShadow = 'none';
              }}
            >
              Book Assessment
            </Link>

            <button
              className="md:hidden p-2 rounded"
              style={{ color: 'hsl(var(--foreground))' }}
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            >
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2, ease: 'easeOut' as const }}
            style={{
              background: 'hsl(var(--background) / 0.98)',
              borderTop: '1px solid hsl(var(--border))',
            }}
          >
            <nav aria-label="Mobile navigation" className="px-6 py-6 flex flex-col gap-4 overflow-y-auto" style={{ maxHeight: 'calc(100dvh - 72px)' }}>
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  to={link.href}
                  className="text-base font-medium py-2"
                  style={{ color: 'hsl(var(--foreground))' }}
                >
                  {link.label}
                </Link>
              ))}
              <Link
                to="/contact"
                className="mt-2 inline-flex items-center justify-center px-5 py-3 text-sm font-semibold rounded"
                style={{
                  background: 'hsl(var(--accent))',
                  color: 'hsl(var(--accent-foreground))',
                }}
              >
                Book a Site Assessment
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
