import Link from 'next/link';
import type { Metadata } from 'next';
import { baseUrl, pageMetadata } from '@/app/metadata';
import { getRootHub } from '@/lib/content/collections';
import { getDocs } from '@/lib/content/docs';
import { breadcrumbJsonLd, jsonLdScript } from '@/lib/jsonld';
import PageHeading from '@/components/PageHeading';

export const dynamic = 'force-static';

export const metadata: Metadata = pageMetadata({
  title: 'About Scribbloo',
  description:
    'Scribbloo is a free site of printable coloring pages and easy drawing tutorials for kids, parents, teachers and grown-ups. No sign-up, no app.',
  path: '/about',
});

export default async function AboutPage() {
  const [{ themes, counts }, tutorials, ideas] = await Promise.all([
    getRootHub(),
    getDocs('how-to-draw'),
    getDocs('drawing-ideas'),
  ]);
  const pages = themes.reduce((sum, t) => sum + (counts.get(t.pathSlugs.join('/')) ?? 0), 0);

  return (
    <div className="container mx-auto max-w-3xl px-4 pb-12">
      {jsonLdScript(
        breadcrumbJsonLd([
          { label: 'Home', href: '/' },
          { label: 'About', href: '/about' },
        ]),
      )}
      {jsonLdScript({
        '@context': 'https://schema.org',
        '@type': 'AboutPage',
        name: 'About Scribbloo',
        url: `${baseUrl}/about`,
        about: { '@type': 'Organization', name: 'Scribbloo', url: baseUrl },
      })}
      <PageHeading title="About Scribbloo" subtitle="Free pages to color and easy things to draw." className="mb-8 mt-6" />
      <div className="space-y-5 rounded-[var(--radius)] border-2 border-ink bg-cream p-7 text-lg leading-relaxed text-ink/85 shadow-pop md:p-10 [&_a]:font-semibold [&_a]:text-teal-deep [&_a]:underline [&_h2]:font-display [&_h2]:text-2xl [&_h2]:font-semibold [&_h2]:text-ink">
        <p>
          Scribbloo is for the moment someone says &quot;I&apos;m bored&quot; and you need something to put on the
          table. Pick a coloring page, download the PDF, print it, done. Or pick an easy drawing lesson and
          make something from a few circles and lines.
        </p>
        <h2>What&apos;s here</h2>
        <ul className="list-disc space-y-2 pl-6">
          <li>
            <Link href="/coloring-pages">{pages} free coloring pages</Link> in {themes.length} themes, from ducks and
            dinosaurs to mandalas and holidays.
          </li>
          <li>
            <Link href="/how-to-draw">{tutorials.length} step by step drawing tutorials</Link> that build each
            drawing from simple shapes.
          </li>
          <li>
            <Link href="/drawing-ideas">{ideas.length} lists of drawing ideas</Link> for when you don&apos;t know
            what to draw.
          </li>
        </ul>
        <h2>Who it&apos;s for</h2>
        <p>
          Parents with a kid at the kitchen table. Teachers who need a quiet-time sheet for 25 kids. Grown-ups who
          like to color with a cup of tea. The simple pages have big shapes for small hands. The detailed ones
          have patterns that take an evening.
        </p>
        <h2>How the pages are made</h2>
        <p>
          We make the line art with AI image tools in one house style: bold black outlines, big spaces to fill and
          no gray shading, so it prints clean on a home printer. Each page gets its own write-up with coloring
          tips and a few facts about what&apos;s in the picture.
        </p>
        <h2>Free, with no sign-up</h2>
        <p>
          Every page is free to download and print. You don&apos;t need an account or an app. See the{' '}
          <Link href="/terms-of-service">terms</Link> and the <Link href="/privacy-policy">privacy policy</Link>.
        </p>
      </div>
    </div>
  );
}
