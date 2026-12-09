import { baseUrl } from '@/app/metadata';
import type { CrumbItem } from '@/components/PageBreadcrumb';

export function jsonLdScript(obj: unknown) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(obj) }} />;
}

export function breadcrumbJsonLd(items: CrumbItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.label,
      item: item.href.startsWith('http') ? item.href : `${baseUrl}${item.href}`,
    })),
  };
}

interface DocJsonLdInput {
  kind: 'howto' | 'article';
  title: string;
  description: string | null;
  url: string;
  image: string | null;
  steps: string[];
}

export function docJsonLd({ kind, title, description, url, image, steps }: DocJsonLdInput) {
  const base = {
    '@context': 'https://schema.org',
    name: title,
    description: description ?? undefined,
    url,
    image: image ?? undefined,
  };
  if (kind === 'howto' && steps.length > 0) {
    return {
      ...base,
      '@type': 'HowTo',
      step: steps.map((name, i) => ({ '@type': 'HowToStep', position: i + 1, name, text: name })),
    };
  }
  return {
    ...base,
    '@type': 'Article',
    headline: title,
    author: { '@type': 'Organization', name: 'Scribbloo', url: baseUrl },
    publisher: { '@type': 'Organization', name: 'Scribbloo', url: baseUrl },
  };
}

export function collectionPageJsonLd(name: string, path: string, items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name,
    url: `${baseUrl}${path}`,
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: items.map((item, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: item.name,
        url: `${baseUrl}${item.path}`,
      })),
    },
  };
}
