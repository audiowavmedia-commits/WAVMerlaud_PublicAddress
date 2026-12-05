import { Link } from 'react-router';
import { FooterParols } from '@/components/ChristmasAccents';

const footerLinks = {
  Platform: [
    { label: 'Technology', href: '/technology' },
    { label: 'Spaces', href: '/spaces' },
    { label: 'IP PA Architecture', href: '/technology' },
    { label: 'Standards Compliance', href: '/technology' },
  ],
  Company: [
    { label: 'About WAVMerlaud', href: '/about' },
    { label: 'WAVMerlaud Platform', href: '/about' },
    { label: 'Merlaud', href: '/about' },
    { label: 'Contact', href: '/contact' },
  ],
  Resources: [
    { label: 'Book a Site Assessment', href: '/contact' },
    { label: 'Articles & Guides', href: '/blog' },
    { label: 'System Design', href: '/spaces' },
    { label: 'Integration Services', href: '/spaces' },
  ],
};

export default function Footer() {
  return (
    <footer
      style={{
        background: 'hsl(var(--surface-deeper))',
        borderTop: '1px solid hsl(var(--border))',
      }}
    >
      {/* Main footer content */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-10 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
          {/* Brand column */}
          <div className="lg:col-span-1">
            <Link to="/" className="inline-block mb-6">
              {/* Footer logo — sizes locked: maxHeight 34px / maxWidth 160px */}
              <img
                src="/airo-assets/images/logo/horizontal/light"
                alt="WAVMerlaud"
                className="block h-auto w-auto object-contain"
                style={{ maxHeight: '34px', maxWidth: '160px' }}
                decoding="async"
                loading="lazy"
              />
            </Link>
            <p className="text-sm leading-relaxed mb-4" style={{ color: 'hsl(var(--muted-foreground))' }}>
              EN54-16 certified IP public address and voice alarm platform. A WAVHub × Merlaud partnership.
            </p>
            {/* Contact details */}
            <address className="not-italic flex flex-col gap-1.5 mb-5 text-xs" style={{ color: 'hsl(var(--muted-foreground))' }}>
              <span>WAVHub Inc. — 118 Ulat, Silang, Cavite, Philippines</span>
              <a href="mailto:inquire@wav.global"
                className="transition-colors duration-150"
                style={{ color: 'hsl(var(--primary))' }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.color = 'hsl(var(--foreground))'; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.color = 'hsl(var(--primary))'; }}>
                inquire@wav.global
              </a>
            </address>
            {/* Sub-brand credits */}
            <div className="flex flex-col gap-2">
              <div className="flex items-center gap-2">
                <span
                  className="text-xs font-semibold px-2 py-1 rounded"
                  style={{
                    background: 'hsl(var(--primary) / 0.15)',
                    color: 'hsl(var(--primary))',
                    border: '1px solid hsl(var(--primary) / 0.3)',
                  }}
                >
                  WAVHub
                </span>
                <span className="text-xs" style={{ color: 'hsl(var(--muted-foreground))' }}>Software Platform & Integrator</span>
              </div>
              <div className="flex items-center gap-2">
                <span
                  className="text-xs font-semibold px-2 py-1 rounded"
                  style={{
                    background: 'hsl(var(--accent) / 0.15)',
                    color: 'hsl(var(--accent))',
                    border: '1px solid hsl(var(--accent) / 0.3)',
                  }}
                >
                  Merlaud
                </span>
                <span className="text-xs" style={{ color: 'hsl(var(--muted-foreground))' }}>Hardware Engineering, est. 1923</span>
              </div>
            </div>
          </div>

          {/* Nav columns */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h3
                className="text-xs font-semibold uppercase tracking-widest mb-5"
                style={{ color: 'hsl(var(--foreground))' }}
              >
                {category}
              </h3>
              <ul className="flex flex-col gap-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.href}
                      className="text-sm transition-colors duration-200"
                      style={{ color: 'hsl(var(--muted-foreground))' }}
                      onMouseEnter={(e) => {
                        (e.target as HTMLElement).style.color = 'hsl(var(--foreground))';
                      }}
                      onMouseLeave={(e) => {
                        (e.target as HTMLElement).style.color = 'hsl(var(--muted-foreground))';
                      }}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom bar */}
      <div
        style={{ borderTop: '1px solid hsl(var(--border))' }}
        className="max-w-7xl mx-auto px-6 lg:px-8 py-6"
      >
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <FooterParols />
            <p className="text-xs text-center md:text-left" style={{ color: 'hsl(var(--muted-foreground))' }}>
              © {new Date().getFullYear()} WAVMerlaud. All rights reserved.
            </p>
          </div>
          <div className="flex items-center gap-6">
            <Link
              to="/privacy"
              className="text-xs transition-colors duration-200"
              style={{ color: 'hsl(var(--muted-foreground))' }}
              onMouseEnter={(e) => { (e.target as HTMLElement).style.color = 'hsl(var(--foreground))'; }}
              onMouseLeave={(e) => { (e.target as HTMLElement).style.color = 'hsl(var(--muted-foreground))'; }}
            >
              Privacy Policy
            </Link>
            <Link
              to="/terms"
              className="text-xs transition-colors duration-200"
              style={{ color: 'hsl(var(--muted-foreground))' }}
              onMouseEnter={(e) => { (e.target as HTMLElement).style.color = 'hsl(var(--foreground))'; }}
              onMouseLeave={(e) => { (e.target as HTMLElement).style.color = 'hsl(var(--muted-foreground))'; }}
            >
              Terms of Use
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
