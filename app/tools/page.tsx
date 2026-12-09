import { Metadata } from 'next';
import { pageMetadata } from '@/app/metadata';
import { getDocs } from '@/lib/content/docs';
import { DocIndex } from '@/components/DocLayouts';

export const dynamic = 'force-static';

export const metadata: Metadata = pageMetadata({
  title: 'Free Coloring and Drawing Tools',
  description:
    'Free Scribbloo tools for coloring and drawing. The first tools are on the way. Until then, print free coloring pages or try a step by step drawing tutorial.',
  path: '/tools',
});

export default async function ToolsIndex() {
  const docs = await getDocs('tools');
  return (
    <DocIndex
      title="Free Coloring and Drawing Tools"
      subtitle="Free coloring and drawing tools are still being built. Until then, print a coloring page or try an easy drawing lesson."
      basePath="/tools"
      docs={docs}
      crumbs={[
        { label: 'Home', href: '/' },
        { label: 'Tools', href: '/tools' },
      ]}
    />
  );
}
