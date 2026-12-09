import { Metadata } from 'next';
import { pageMetadata } from '@/app/metadata';
import { getDocs } from '@/lib/content/docs';
import { DocIndex } from '@/components/DocLayouts';

export const dynamic = 'force-static';

export const metadata: Metadata = pageMetadata({
  title: 'How to Draw: Easy Step by Step Drawing Tutorials',
  description:
    'Free, easy step by step drawing tutorials for kids and beginners. Learn how to draw animals, people, flowers, cars and more, one simple shape at a time.',
  path: '/how-to-draw',
});

export default async function HowToDrawIndex() {
  const docs = await getDocs('how-to-draw');
  return (
    <DocIndex
      title="How to Draw"
      subtitle="How to draw animals, people, flowers and cars with easy step by step drawing tutorials. Each one starts with simple shapes, so kids and beginners can follow along."
      basePath="/how-to-draw"
      docs={docs}
      crumbs={[
        { label: 'Home', href: '/' },
        { label: 'How to Draw', href: '/how-to-draw' },
      ]}
    />
  );
}
