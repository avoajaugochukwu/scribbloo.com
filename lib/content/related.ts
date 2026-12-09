import 'server-only';

import { getAllCollectionNodes, type CollectionNode } from './collections';
import { getDoc, getDocs, type Doc } from './docs';

export interface RelatedLink {
  href: string;
  label: string;
}

const SIBLING_LIMIT = 4;

async function collectionForSubject(slug: string): Promise<CollectionNode | undefined> {
  const nodes = await getAllCollectionNodes();
  return (
    nodes.find((n) => n.pathSlugs.at(-1) === slug) ??
    nodes.find((n) => n.category.aliases.includes(slug))
  );
}

/** Coloring collection + tutorial for the same subject, then sibling docs in the same category. */
export async function relatedForDoc(doc: Doc): Promise<RelatedLink[]> {
  const links: RelatedLink[] = [];
  const collection = await collectionForSubject(doc.slug);
  if (collection) links.push({ href: collection.href, label: `${collection.category.name} coloring pages` });
  if (doc.namespace !== 'how-to-draw') {
    const tutorial = await getDoc('how-to-draw', doc.slug);
    if (tutorial) links.push({ href: `/how-to-draw/${tutorial.slug}`, label: tutorial.title });
  }
  const siblings = (await getDocs(doc.namespace))
    .filter((d) => d.slug !== doc.slug && d.category === doc.category)
    .slice(0, SIBLING_LIMIT);
  links.push(...siblings.map((d) => ({ href: `/${d.namespace}/${d.slug}`, label: d.title })));
  return links;
}

/** The how-to-draw tutorial for a collection's subject, if one exists. */
export async function tutorialForCollection(node: CollectionNode): Promise<RelatedLink | null> {
  const slugs = new Set([node.pathSlugs.at(-1), ...node.category.aliases]);
  const doc = (await getDocs('how-to-draw')).find((d) => slugs.has(d.slug));
  return doc ? { href: `/how-to-draw/${doc.slug}`, label: doc.title } : null;
}

/** Collections a collection names in its `related` frontmatter, in listed order. */
export async function relatedCollections(node: CollectionNode): Promise<RelatedLink[]> {
  const nodes = await getAllCollectionNodes();
  return node.category.related.flatMap((path) => {
    const target = nodes.find((n) => n.pathSlugs.join('/') === path);
    return target ? [{ href: target.href, label: `${target.category.name} coloring pages` }] : [];
  });
}
