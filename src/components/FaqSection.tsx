import { getPageSeo, type Faq } from '@/lib/page-seo';

interface FaqSectionProps {
  path: string;
  faqs?: Faq[];
  heading?: string;
  intro?: string;
}

/**
 * Visible questions and answers. Reads the same FAQ data that SeoHead turns
 * into FAQPage structured data, so the markup always matches the page.
 * Answers are always open (no accordion) so readers and crawlers see the same text.
 */
export default function FaqSection({ path, faqs, heading = 'Frequently asked questions', intro }: FaqSectionProps) {
  const items = faqs ?? getPageSeo(path)?.faqs ?? [];
  if (items.length === 0) return null;

  return (
    <section
      className="relative py-14 lg:py-24"
      style={{ background: 'hsl(var(--surface-l1))', borderTop: '1px solid hsl(var(--white) / 0.05)' }}
      aria-labelledby="faq-heading">
      <div className="max-w-4xl mx-auto px-6 lg:px-8">
        <span
          className="block text-xs font-bold uppercase tracking-[0.2em] mb-3"
          style={{ color: 'hsl(var(--primary))' }}>
          FAQ
        </span>
        <h2
          id="faq-heading"
          className="text-3xl md:text-4xl font-black mb-4"
          style={{ fontFamily: 'var(--font-heading)', color: 'hsl(var(--grey-high))' }}>
          {heading}
        </h2>
        {intro && (
          <p className="text-base leading-relaxed mb-10" style={{ color: 'hsl(var(--grey-mid))' }}>
            {intro}
          </p>
        )}
        <div className={`flex flex-col gap-3 ${intro ? '' : 'mt-8'}`}>
          {items.map((f, i) => (
            <article
              key={f.q}
              className="rounded-xl px-6 py-5"
              style={{ background: 'hsl(var(--surface-l2))', border: '1px solid hsl(var(--primary) / 0.12)' }}>
              <div className="flex items-start gap-4 mb-2">
                <span className="shrink-0 text-xs font-black font-mono mt-1 w-6 text-right" style={{ color: 'hsl(var(--grey-dim))' }} aria-hidden="true">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3 className="text-sm md:text-base font-semibold leading-snug" style={{ color: 'hsl(var(--grey-high))' }}>
                  {f.q}
                </h3>
              </div>
              <p className="text-sm leading-relaxed sm:pl-10" style={{ color: 'hsl(var(--grey-mid))' }}>
                {f.a}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
