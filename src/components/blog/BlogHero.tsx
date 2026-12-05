/**
 * BlogHero Component Props
 */
interface BlogHeroProps {
  /** Hero title */
  title?: string;
  /** Hero subtitle/description */
  subtitle?: string;
  /** Hero variant */
  variant?: 'default' | 'minimal' | 'centered';
  /** Background image URL (optional) */
  backgroundImage?: string;
}

/**
 * BlogHero Component
 *
 * Displays a hero section for blog pages with title, subtitle, and optional background.
 * Automatically inherits site colors from CSS variables.
 *
 * @param props - Component props
 * @returns BlogHero component
 */
export default function BlogHero({
  title = 'Blog',
  subtitle = 'Thoughts, stories, and ideas',
  variant = 'default',
  backgroundImage
}: BlogHeroProps) {
  if (variant === 'minimal') {
    return (
      <div className="border-b border-border bg-background">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <h1 className="text-3xl font-bold text-foreground">{title}</h1>
          {subtitle && (
            <p className="text-muted-foreground mt-2">{subtitle}</p>
          )}
        </div>
      </div>
    );
  }

  if (variant === 'centered') {
    return (
      <div className="relative bg-background border-b border-border">
        {backgroundImage && (
          <div
            className="absolute inset-0 opacity-10"
            style={{
              backgroundImage: `url(${backgroundImage})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center'
            }}
          />
        )}
        <div className="relative max-w-4xl mx-auto px-4 py-24 text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-6">
            {title}
          </h1>
          {subtitle && (
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              {subtitle}
            </p>
          )}
        </div>
      </div>
    );
  }

  // Default variant
  return (
    <div
      className="relative overflow-hidden"
      style={{
        background: 'hsl(var(--surface-l1))',
        borderBottom: '1px solid hsl(var(--black) / 0.50)',
      }}>
      {/* Lime glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse 60% 80% at 0% 50%, hsl(var(--primary) / 0.06) 0%, transparent 70%)' }} />
      {/* Grid */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(hsl(var(--primary) / 0.03) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--primary) / 0.03) 1px, transparent 1px)`,
          backgroundSize: '40px 40px'
        }} />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8 py-20 md:py-28">
        <div className="max-w-3xl flex flex-col gap-5">
          <div className="flex items-center gap-3">
            <div className="w-8 h-px" style={{ background: 'hsl(var(--primary))' }} />
            <span className="text-xs font-semibold tracking-widest uppercase" style={{ color: 'hsl(var(--primary))' }}>
              Technical Blog
            </span>
          </div>
          <h1
            className="text-4xl md:text-5xl font-black leading-tight"
            style={{ fontFamily: 'var(--font-heading)', color: 'hsl(var(--grey-high))' }}>
            {title}
          </h1>
          {subtitle && (
            <p className="text-lg leading-relaxed" style={{ color: 'hsl(var(--grey-mid))' }}>
              {subtitle}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
