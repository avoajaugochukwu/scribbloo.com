/**
 * Single source of truth for coloring-page image alt text (grid card + detail page).
 * Shape: `<title> coloring page[ for <audience>]: <scene>`. The scene is the leaf
 * description minus its "…, a <x> coloring page." tail, so the alt says what is drawn.
 */
import type { ColoringPage } from '@/lib/content/types';

const AUDIENCE: Record<string, string> = {
  kids: 'for kids',
  kid: 'for kids',
  adults: 'for adults',
  adult: 'for adults',
};

const ALT_MAX = 160;

function scene(description: string | null | undefined): string {
  if (!description) return '';
  let s = description.trim().split(/(?<=\.)\s/)[0].replace(/\.$/, '');
  if (/coloring page$/i.test(s)) {
    const cut = Math.max(s.lastIndexOf(', a '), s.lastIndexOf(', an '), s.lastIndexOf(', the '));
    if (cut > 0) s = s.slice(0, cut);
  }
  s = s.replace(/^(\S+\s){0,5}?\S*\s?coloring page(:|\sof|\swith)?\s*/i, '');
  return s ? s.charAt(0).toLowerCase() + s.slice(1) : '';
}

/** Visible first line on a leaf: the keyword ("<title> coloring page") followed by what is drawn. */
export function coloringPageIntro(page: Pick<ColoringPage, 'title' | 'description'>): string {
  const detail = scene(page.description);
  return detail ? `${page.title} coloring page: ${detail}.` : `${page.title} coloring page, free to download as a PDF and print.`;
}

export function coloringPageAlt(page: Pick<ColoringPage, 'title' | 'tags' | 'description'>): string {
  const audience = page.tags.map((t) => AUDIENCE[t.toLowerCase()]).find(Boolean);
  const head = `${page.title} coloring page${audience ? ` ${audience}` : ''}`;
  const detail = scene(page.description);
  const full = detail ? `${head}: ${detail}` : head;
  if (full.length <= ALT_MAX) return full;
  const clipped = full.slice(0, ALT_MAX);
  const comma = clipped.lastIndexOf(', ');
  return comma > head.length ? clipped.slice(0, comma) : clipped.slice(0, clipped.lastIndexOf(' '));
}
