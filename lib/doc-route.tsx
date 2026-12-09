import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { pageMetadata } from '@/app/metadata';
import { getDoc, getDocSlugs } from '@/lib/content/docs';
import { DocArticle } from '@/components/DocLayouts';

interface DocSection {
  namespace: string;
  label: string;
  notFoundTitle: string;
}

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function docRoute({ namespace, label, notFoundTitle }: DocSection) {
  const basePath = `/${namespace}`;

  async function generateStaticParams() {
    return (await getDocSlugs(namespace)).map((slug) => ({ slug }));
  }

  async function Page({ params }: PageProps) {
    const { slug } = await params;
    const doc = await getDoc(namespace, slug);
    if (!doc) notFound();
    return (
      <DocArticle
        doc={doc}
        crumbs={[
          { label: 'Home', href: '/' },
          { label, href: basePath },
          { label: doc.title, href: `${basePath}/${doc.slug}` },
        ]}
      />
    );
  }

  async function generateMetadata({ params }: PageProps): Promise<Metadata> {
    const { slug } = await params;
    const doc = await getDoc(namespace, slug);
    if (!doc) return { title: notFoundTitle };
    return pageMetadata({
      title: doc.title,
      description: doc.description ?? '',
      path: `${basePath}/${doc.slug}`,
      type: 'article',
    });
  }

  return { generateStaticParams, Page, generateMetadata };
}
