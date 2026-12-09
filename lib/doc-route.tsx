import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { baseUrl, pageMetadata } from '@/app/metadata';
import { docSteps, getDoc, getDocSlugs } from '@/lib/content/docs';
import { relatedForDoc } from '@/lib/content/related';
import { docJsonLd, breadcrumbJsonLd, jsonLdScript } from '@/lib/jsonld';
import { imageUrl } from '@/lib/images';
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
    const path = `${basePath}/${doc.slug}`;
    const crumbs = [
      { label: 'Home', href: '/' },
      { label, href: basePath },
      { label: doc.title, href: path },
    ];
    const image = doc.featuredImage
      ? `${baseUrl}${imageUrl({ kind: 'doc-featured', namespace: doc.namespace, slug: doc.slug })}`
      : null;
    return (
      <>
        {jsonLdScript(
          docJsonLd({
            kind: namespace === 'how-to-draw' ? 'howto' : 'article',
            title: doc.title,
            description: doc.description,
            url: `${baseUrl}${path}`,
            image,
            steps: docSteps(doc),
          }),
        )}
        {jsonLdScript(breadcrumbJsonLd(crumbs))}
        <DocArticle doc={doc} crumbs={crumbs} related={await relatedForDoc(doc)} />
      </>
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
      image: doc.featuredImage
        ? imageUrl({ kind: 'doc-featured', namespace: doc.namespace, slug: doc.slug })
        : undefined,
    });
  }

  return { generateStaticParams, Page, generateMetadata };
}
