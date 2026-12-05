import { useParams, Link, Navigate } from 'react-router';
import { Helmet } from '@dr.pogodin/react-helmet';
import BlogPost from '../components/blog/BlogPost';
import BlogGrid from '../components/blog/BlogGrid';
import { getPostBySlug, getRelatedPosts } from '../lib/blog';

const site = 'https://wavmerlaud.com';

/**
 * Blog post detail page component
 *
 * Displays a single blog post with related posts.
 * Uses the slug parameter from the URL to find the post.
 */
export default function BlogPostPage() {
  const { slug } = useParams<{ slug: string }>();

  // Synchronous lookup — no useEffect/state so HMR content updates re-render immediately
  const post = slug ? getPostBySlug(slug) : null;
  const relatedPosts = post ? getRelatedPosts(post, 3) : [];

  if (!post) {
    return <Navigate to="/blog" replace />;
  }

  const postUrl = `${site}/blog/${post.slug}`;
  const ogImage = post.featuredImage && post.featuredImage.startsWith('http')
    ? post.featuredImage
    : `${site}/og-image.png`;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    '@id': `${postUrl}#article`,
    headline: post.seoTitle ?? post.title,
    description: post.seoDescription ?? post.excerpt,
    url: postUrl,
    datePublished: post.publishedAt,
    dateModified: post.updatedAt ?? post.publishedAt,
    image: {
      '@type': 'ImageObject',
      url: ogImage,
      width: 1200,
      height: 630
    },
    inLanguage: 'en',
    author: {
      '@type': 'Organization',
      '@id': `${site}/#organization`,
      name: 'WAVMerlaud',
    },
    publisher: {
      '@type': 'Organization',
      '@id': `${site}/#organization`,
      name: 'WAVMerlaud',
      logo: {
        '@type': 'ImageObject',
        url: `${site}/airo-assets/images/logo/horizontal`,
        width: 300,
        height: 80,
      },
    },
    isPartOf: { '@id': `${site}/blog#blog` },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': postUrl,
      speakable: {
        '@type': 'SpeakableSpecification',
        cssSelector: ['h1', 'h2', '.article-excerpt']
      }
    },
    about: [
      { '@type': 'Thing', name: 'IP Public Address System' },
      { '@type': 'Thing', name: 'EN54-16 Voice Alarm' },
      { '@type': 'Thing', name: 'PAVA System' },
      { '@type': 'Thing', name: 'Emergency Voice Alarm System' },
    ],
    mentions: [
      { '@type': 'Organization', '@id': `${site}/#organization`, name: 'WAVMerlaud' },
    ],
    ...(post.tags && post.tags.length > 0 ? { keywords: post.tags.join(', ') } : {}),
    ...(post.category ? { articleSection: post.category } : {}),
  };

  const breadcrumbLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${site}/` },
      { '@type': 'ListItem', position: 2, name: 'Blog', item: `${site}/blog` },
      { '@type': 'ListItem', position: 3, name: post.title, item: postUrl },
    ],
  };

  return (
    <main className="min-h-screen bg-background">
      <Helmet>
        <title>{post.seoTitle ?? `${post.title} — WAVMerlaud`}</title>
        <meta name="description" content={post.seoDescription ?? post.excerpt ?? ''} />
        <link rel="canonical" href={postUrl} />
        {post.tags && post.tags.length > 0 && <meta name="keywords" content={post.tags.join(', ')} />}
        <meta property="og:title" content={post.seoTitle ?? post.title} />
        <meta property="og:description" content={post.seoDescription ?? post.excerpt ?? ''} />
        <meta property="og:type" content="article" />
        <meta property="og:url" content={postUrl} />
        <meta property="og:image" content={ogImage} />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:image:alt" content={post.title} />
        <meta property="og:site_name" content="WAVMerlaud" />
        <meta property="article:published_time" content={post.publishedAt} />
        {post.updatedAt && <meta property="article:modified_time" content={post.updatedAt} />}
        <meta property="article:author" content="WAVMerlaud Engineering Team" />
        {post.tags && post.tags.map(tag => (
          <meta key={tag} property="article:tag" content={tag} />
        ))}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={post.seoTitle ?? post.title} />
        <meta name="twitter:description" content={post.seoDescription ?? post.excerpt ?? ''} />
        <meta name="twitter:image" content={ogImage} />
        <meta name="twitter:image:alt" content={post.title} />
        <script type="application/ld+json">{JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>
        <script type="application/ld+json">{JSON.stringify(breadcrumbLd).replace(/</g, '\\u003c')}</script>
      </Helmet>

      {/* Visually-hidden h1 for SEO — the visible h1 is rendered inside BlogPost */}
      <h1 className="sr-only">{post.title}</h1>

      {/* Back to Blog Link */}
      <div className="max-w-4xl mx-auto px-4 pt-8">
        <Link
          to="/blog"
          className="inline-flex items-center gap-2 text-primary hover:text-primary/80 transition-colors font-medium"
        >
          <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 19l-7-7 7-7"
            />
          </svg>
          Back to Blog
        </Link>
      </div>

      {/* Blog Post Content */}
      <BlogPost post={post} />

      {/* Related Posts */}
      {relatedPosts.length > 0 && (
        <div className="max-w-7xl mx-auto px-4 py-16 border-t border-border mt-16">
          <h2 className="text-3xl font-bold text-foreground mb-8">
            Related Posts
          </h2>
          <BlogGrid posts={relatedPosts} variant="default" columns={3} />
        </div>
      )}
    </main>
  );
}
