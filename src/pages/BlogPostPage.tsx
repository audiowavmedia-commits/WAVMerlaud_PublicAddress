import { useParams, useLocation, Link } from 'react-router';
import SeoHead from '@/components/SeoHead';
import { ORG_ID, SITE_URL } from '@/lib/site-facts';
import NotFoundPage from './_404';
import BlogPost from '../components/blog/BlogPost';
import BlogGrid from '../components/blog/BlogGrid';
import { getPostBySlug, getRelatedPosts } from '../lib/blog';


/**
 * Blog post detail page component
 *
 * Displays a single blog post with related posts.
 * Uses the slug parameter from the URL to find the post.
 */
export default function BlogPostPage() {
  const params = useParams<{ slug: string }>();
  const location = useLocation();
  // Fall back to the URL when a route has no :slug param.
  const slug = params.slug ?? location.pathname.replace(/^\/blog\/?/, '').replace(/\/$/, '');

  // Synchronous lookup — no useEffect/state so HMR content updates re-render immediately
  const post = slug ? getPostBySlug(slug) : null;
  const relatedPosts = post ? getRelatedPosts(post, 3) : [];

  if (!post) {
    return <NotFoundPage />;
  }

  const path = `/blog/${post.slug}`;
  const postUrl = `${SITE_URL}${path}`;
  // Only share images hosted on this site; external stock images can disappear.
  const image = post.featuredImage?.startsWith('/') ? `${SITE_URL}${post.featuredImage}` : undefined;
  const modified = (post.updatedAt ?? post.publishedAt).slice(0, 10);

  const articleNode = {
    '@type': 'TechArticle',
    '@id': `${postUrl}#article`,
    headline: post.title,
    description: post.seoDescription ?? post.excerpt,
    url: postUrl,
    datePublished: post.publishedAt,
    dateModified: post.updatedAt ?? post.publishedAt,
    ...(image ? { image } : {}),
    inLanguage: 'en',
    author: { '@type': 'Organization', name: post.author ?? 'WAVMerlaud Engineering Team', parentOrganization: { '@id': ORG_ID } },
    publisher: { '@id': ORG_ID },
    isPartOf: { '@id': `${SITE_URL}/blog#blog` },
    mainEntityOfPage: { '@id': `${postUrl}#webpage` },
    ...(post.tags && post.tags.length > 0 ? { keywords: post.tags.join(', ') } : {}),
    ...(post.category ? { articleSection: post.category } : {}),
  };

  return (
    <main className="min-h-screen bg-background">
      <SeoHead
        path={path}
        page={{
          name: post.title,
          title: post.seoTitle ?? `${post.title} | WAVMerlaud`,
          description: post.seoDescription ?? post.excerpt,
          indexable: true,
          ogType: 'article',
          datePublished: post.publishedAt.slice(0, 10),
          dateModified: modified,
        }}
        parents={[{ name: 'Resources', path: '/blog' }]}
        extraNodes={[articleNode]}
        image={image}
        imageAlt={post.title}
      />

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
