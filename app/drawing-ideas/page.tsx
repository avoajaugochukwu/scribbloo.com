import { Metadata } from 'next';
import { pageMetadata } from '@/app/metadata';
import { getDocs } from '@/lib/content/docs';
import { DocIndex } from '@/components/DocLayouts';

export const dynamic = 'force-static';

export const metadata: Metadata = pageMetadata({
  title: 'Drawing Ideas: What to Draw When You Are Stuck',
  description:
    'Drawing ideas for when you don\'t know what to draw: cute, easy, cool, creepy and seasonal lists, plus sketchbook prompts and drawing challenges.',
  path: '/drawing-ideas',
});

export default async function DrawingIdeasIndex() {
  const docs = await getDocs('drawing-ideas');
  return (
    <DocIndex
      title="Drawing Ideas"
      subtitle="Hundreds of things to draw when you need a spark of inspiration."
      basePath="/drawing-ideas"
      docs={docs}
      crumbs={[
        { label: 'Home', href: '/' },
        { label: 'Drawing Ideas', href: '/drawing-ideas' },
      ]}
    />
  );
}
