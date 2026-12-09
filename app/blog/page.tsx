import type { Metadata } from 'next';
import { format } from 'date-fns';

import { getAllPosts } from '@/lib/content/blog';
import { imageUrl } from '@/lib/images';
import { pageMetadata } from '@/app/metadata';
import { breadcrumbJsonLd, jsonLdScript } from '@/lib/jsonld';
import { BlogPostCard } from '@/components/BlogPostCard';
import PageHeading from '@/components/PageHeading';

const FALLBACK_IMAGE = '/og-image.png';

export const metadata: Metadata = pageMetadata({
  title: 'Drawing Ideas and Coloring Blog',
  description:
    'Easy drawing ideas for beginners and kids, holiday doodles, and coloring printables, written to get you from blank page to finished picture.',
  path: '/blog',
});

export default async function BlogIndex() {
  const posts = await getAllPosts();

  if (posts.length === 0) {
    return (
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-8 text-center">Blog</h1>
        <div className="text-center text-muted-foreground">No posts found.</div>
      </div>
    );
  }

  const cards = posts.map((post) => ({
    id: post.slug,
    slug: post.slug,
    title: post.title,
    excerpt: post.excerpt ?? 'No excerpt available.',
    formattedDate: post.publishedAt
      ? format(new Date(post.publishedAt), 'MMMM d, yyyy')
      : '',
    featuredImageUrl: post.featuredImage
      ? imageUrl({ kind: 'blog-featured', slug: post.slug })
      : FALLBACK_IMAGE,
    author: post.author ?? 'Scribbloo',
  }));

  return (
    <div className="container mx-auto px-4 py-12">
      {jsonLdScript(
        breadcrumbJsonLd([
          { label: 'Home', href: '/' },
          { label: 'Blog', href: '/blog' },
        ]),
      )}
      <PageHeading
        title="Drawing Ideas and Coloring Blog"
        subtitle="Our drawing ideas and coloring blog: what to draw, how to start, and how to turn a photo into a coloring page."
        className="mb-12"
      />

      <div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {cards.map((post) => (
            <BlogPostCard key={post.id} post={post} />
          ))}
        </div>
      </div>
    </div>
  );
}
