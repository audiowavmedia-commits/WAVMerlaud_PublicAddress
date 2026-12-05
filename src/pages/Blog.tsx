import { useSearchParams } from 'react-router';
import { Helmet } from '@dr.pogodin/react-helmet';
import { blog_page } from 'virtual:content';
import BlogGrid from '../components/blog/BlogGrid';
import { getBlogPosts, getPostsByCategory, getPostsByTag, paginatePosts, getAllCategories, getAllTags } from '../lib/blog';

/**
 * Blog page component
 *
 * Displays a list of blog posts with filtering and pagination.
 * Supports filtering by category and tag via URL search params.
 * Posts are loaded synchronously so they appear in the SSR HTML for crawlers.
 */
export default function BlogPage() {
  const [searchParams, setSearchParams] = useSearchParams();

  // Get filter params
  const categoryFilter = searchParams.get('category');
  const tagFilter = searchParams.get('tag');
  const page = parseInt(searchParams.get('page') || '1', 10);

  // Load posts synchronously — virtual:content is available at SSR time.
  // This ensures crawlers and slow connections see real post data in the HTML.
  const allPosts = categoryFilter
    ? getPostsByCategory(categoryFilter)
    : tagFilter
    ? getPostsByTag(tagFilter)
    : getBlogPosts();

  const categories = getAllCategories();
  const tags = getAllTags();

  // Paginate posts
  const { posts: paginatedPosts, pagination } = paginatePosts(allPosts, page, 9);

  // Clear filters
  const clearFilters = () => {
    setSearchParams({});
  };

  // Set category filter
  const setCategory = (category: string) => {
    setSearchParams({ category });
  };

  // Set tag filter
  const setTag = (tag: string) => {
    setSearchParams({ tag });
  };

  // Change page
  const goToPage = (newPage: number) => {
    const params: Record<string, string> = { page: newPage.toString() };
    if (categoryFilter) params.category = categoryFilter;
    if (tagFilter) params.tag = tagFilter;
    setSearchParams(params);
  };

  return (
    <div style={{ background: 'hsl(var(--surface-l0))' }}>
      <Helmet>
        <title>EN54-16 &amp; IP PA Technical Guides — WAVMerlaud Resources</title>
        <meta name="description" content="Technical guides, EN54-16 voice alarm compliance deep-dives, IP PA vs traditional PA comparisons, and engineering perspectives on IP public address systems for airports, rail, retail, and industrial sites." />
        <link rel="canonical" href="https://wavmerlaud.com/blog" />
        <meta name="keywords" content="EN54-16 compliance guide, IP PA technical guide, voice alarm system guide, IP public address articles, PAVA system resources, PA system engineering" />
        <meta property="og:title" content="EN54-16 &amp; IP PA Technical Guides — WAVMerlaud Resources" />
        <meta property="og:description" content="Technical guides, EN54-16 voice alarm compliance deep-dives, IP PA vs traditional PA comparisons, and engineering perspectives on IP public address systems." />
        <meta property="og:url" content="https://wavmerlaud.com/blog" />
        <meta property="og:type" content="website" />
        <meta property="og:image" content="https://wavmerlaud.com/og-image.png" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:locale" content="en_GB" />
        <meta property="og:site_name" content="WAVMerlaud" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="EN54-16 &amp; IP PA Technical Guides — WAVMerlaud Resources" />
        <meta name="twitter:description" content="Technical guides, EN54-16 voice alarm compliance deep-dives, IP PA vs traditional PA comparisons, and engineering perspectives on IP public address systems." />
        <meta name="twitter:image" content="https://wavmerlaud.com/og-image.png" />
        <script type="application/ld+json">{JSON.stringify({
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'Blog',
              '@id': 'https://wavmerlaud.com/blog#blog',
              name: 'WAVMerlaud IP PA Resources',
              description: 'Technical guides, EN54-16 compliance deep-dives, IP PA vs traditional PA comparisons, and engineering perspectives on IP public address systems for airports, rail, retail, and industrial sites.',
              url: 'https://wavmerlaud.com/blog',
              publisher: { '@id': 'https://wavmerlaud.com/#organization' },
              inLanguage: 'en',
              isPartOf: { '@id': 'https://wavmerlaud.com/#website' },
              about: [
                { '@type': 'Thing', name: 'EN54-16 Voice Alarm Compliance' },
                { '@type': 'Thing', name: 'IP Public Address Systems' },
                { '@type': 'Thing', name: 'PAVA Systems' },
                { '@type': 'Thing', name: 'Emergency Voice Alarm' }
              ]
            },
            {
              '@type': 'WebPage',
              '@id': 'https://wavmerlaud.com/blog#webpage',
              url: 'https://wavmerlaud.com/blog',
              name: 'EN54-16 & IP PA Technical Guides — WAVMerlaud Resources',
              isPartOf: { '@id': 'https://wavmerlaud.com/#website' },
              about: { '@id': 'https://wavmerlaud.com/#organization' },
              dateModified: '2026-09-29',
              speakable: { '@type': 'SpeakableSpecification', cssSelector: ['h1', 'h2'] }
            },
            {
              '@type': 'BreadcrumbList',
              itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://wavmerlaud.com/' },
                { '@type': 'ListItem', position: 2, name: 'Resources', item: 'https://wavmerlaud.com/blog' }
              ]
            }
          ]
        }).replace(/</g, '\\u003c')}</script>
      </Helmet>
      {/* Hero Section */}
      <div
        className="relative overflow-hidden"
        style={{
          background: 'hsl(var(--surface-l1))',
          borderBottom: '1px solid hsl(var(--black) / 0.50)',
        }}>
        <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(ellipse 60% 80% at 0% 50%, hsl(var(--primary) / 0.06) 0%, transparent 70%)' }} />
        <div className="absolute inset-0 pointer-events-none" style={{ backgroundImage: `linear-gradient(hsl(var(--primary) / 0.03) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--primary) / 0.03) 1px, transparent 1px)`, backgroundSize: '40px 40px' }} />
        <div className="relative max-w-7xl mx-auto px-6 lg:px-8 py-20 md:py-28">
          <div className="max-w-3xl flex flex-col gap-5">
            <div className="flex items-center gap-3">
              <div className="w-8 h-px" style={{ background: 'hsl(var(--primary))' }} />
              <span className="text-xs font-semibold tracking-widest uppercase" style={{ color: 'hsl(var(--primary))' }}>{blog_page.hero.eyebrow}</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-black leading-tight" style={{ fontFamily: 'var(--font-heading)', color: 'hsl(var(--grey-high))' }}>
              {blog_page.hero.title}
            </h1>
            <p className="text-lg leading-relaxed" style={{ color: 'hsl(var(--grey-mid))' }}>
              {blog_page.hero.subtitle}
            </p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        {/* Filters */}
        <div className="mb-8 flex flex-wrap items-center gap-4">
          {/* Active Filters */}
          {(categoryFilter || tagFilter) && (
            <div className="flex items-center gap-2">
              <span className="text-sm text-muted-foreground">Filters:</span>
              {categoryFilter && (
                <span className="inline-flex items-center gap-2 px-3 py-1.5 bg-primary text-primary-foreground rounded-full text-sm font-medium">
                  Category: {categoryFilter}
                  <button
                    onClick={clearFilters}
                    className="hover:opacity-80 transition-opacity"
                    aria-label="Clear filter"
                  >
                    ×
                  </button>
                </span>
              )}
              {tagFilter && (
                <span className="inline-flex items-center gap-2 px-3 py-1.5 bg-primary text-primary-foreground rounded-full text-sm font-medium">
                  Tag: {tagFilter}
                  <button
                    onClick={clearFilters}
                    className="hover:opacity-80 transition-opacity"
                    aria-label="Clear filter"
                  >
                    ×
                  </button>
                </span>
              )}
            </div>
          )}

          {/* Category Filter Dropdown */}
          {categories.length > 0 && !categoryFilter && (
            <div className="relative">
              <select
                className="px-4 py-2 bg-card border border-border rounded-lg text-card-foreground text-sm font-medium hover:border-primary transition-colors cursor-pointer"
                onChange={(e) => setCategory(e.target.value)}
                value=""
              >
              <option value="">{blog_page.filterLabel}</option>
                {categories.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </div>
          )}

          {/* Tag Filter */}
          {tags.length > 0 && !tagFilter && (
            <div className="flex flex-wrap gap-2">
              <span className="text-sm text-muted-foreground self-center">{blog_page.tagsLabel}</span>
              {tags.slice(0, 5).map((tag) => (
                <button
                  key={tag}
                  onClick={() => setTag(tag)}
                  className="px-3 py-1.5 text-xs font-medium bg-accent text-accent-foreground rounded-full hover:bg-accent/80 transition-colors"
                >
                  #{tag}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Post Count */}
        <div className="mb-6">
          <p className="text-sm text-muted-foreground">
            {pagination.totalPosts} {pagination.totalPosts === 1 ? 'post' : 'posts'}
            {categoryFilter && ` in ${categoryFilter}`}
            {tagFilter && ` tagged with ${tagFilter}`}
          </p>
        </div>

        {/* Blog Grid */}
        <BlogGrid posts={paginatedPosts} variant="default" columns={3} />

        {/* Pagination */}
        {pagination.totalPages > 1 && (
          <div className="mt-12 flex justify-center items-center gap-2">
            <button
              onClick={() => goToPage(pagination.currentPage - 1)}
              disabled={!pagination.hasPreviousPage}
              className="px-4 py-2 bg-card border border-border rounded-lg text-card-foreground font-medium hover:border-primary transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Previous
            </button>

            <div className="flex gap-2">
              {Array.from({ length: pagination.totalPages }, (_, i) => i + 1).map((pageNum) => (
                <button
                  key={pageNum}
                  onClick={() => goToPage(pageNum)}
                  className={`w-10 h-10 rounded-lg font-medium transition-colors ${
                    pageNum === pagination.currentPage
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-card border border-border text-card-foreground hover:border-primary'
                  }`}
                >
                  {pageNum}
                </button>
              ))}
            </div>

            <button
              onClick={() => goToPage(pagination.currentPage + 1)}
              disabled={!pagination.hasNextPage}
              className="px-4 py-2 bg-card border border-border rounded-lg text-card-foreground font-medium hover:border-primary transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Next
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
