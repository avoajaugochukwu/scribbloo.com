import Link from 'next/link';
import { BrandMark } from '@/components/BrandMark';
import { themeLinks as allThemes } from '@/lib/content/runtime-index';

const exploreLinks = [
  { href: '/coloring-pages', label: 'Coloring Pages' },
  { href: '/how-to-draw', label: 'How to Draw' },
  { href: '/drawing-ideas', label: 'Drawing Ideas' },
  { href: '/blog', label: 'Blog' },
];

const helloLinks = [
  { href: '/about', label: 'About Scribbloo' },
  { href: '/privacy-policy', label: 'Privacy' },
  { href: '/terms-of-service', label: 'Terms' },
];

export function Footer() {
  const year = new Date().getFullYear();
  const themeLinks = allThemes.slice(0, 6);

  return (
    <footer className="mt-10 border-t-2 border-ink">
      <div className="container mx-auto grid grid-cols-1 gap-8 px-4 pt-12 pb-8 sm:grid-cols-2 lg:grid-cols-[1.6fr_repeat(3,1fr)] lg:px-7">
        <div>
          <Link href="/" aria-label="Scribbloo home">
            <BrandMark />
          </Link>
          <p className="mt-3.5 max-w-[34ch] font-semibold text-ink-soft">
            Free coloring pages and easy drawing lessons for kids, parents, teachers and anyone with a crayon.
          </p>
        </div>

        <FooterCol title="Explore" links={exploreLinks} />

        <nav>
          <h4 className="mb-3.5 font-display text-base font-semibold">Themes</h4>
          <ul className="grid gap-2.5">
            {themeLinks.map((t) => (
              <li key={t.href}>
                <Link
                  href={t.href}
                  className="font-semibold text-ink-soft transition-colors hover:text-ink"
                >
                  {t.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <FooterCol title="Hello" links={helloLinks} />
      </div>

      <div className="container mx-auto px-4 lg:px-7">
        <div className="flex flex-wrap items-center justify-between gap-3 border-t-2 border-line py-5 text-sm font-bold text-ink-soft">
          <span>
            © {year} Scribbloo. Made for messy, joyful coloring. Built by{' '}
            <a
              href="https://bottta.com/"
              target="_blank"
              rel="noopener"
              className="underline transition-colors hover:text-ink"
            >
              bottta
            </a>
            .
          </span>
          <span>Free to print. No sign-up.</span>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({
  title,
  links,
}: {
  title: string;
  links: { href: string; label: string }[];
}) {
  return (
    <nav>
      <h4 className="mb-3.5 font-display text-base font-semibold">{title}</h4>
      <ul className="grid gap-2.5">
        {links.map((l) => (
          <li key={l.href}>
            <Link
              href={l.href}
              prefetch={false}
              className="font-semibold text-ink-soft transition-colors hover:text-ink"
            >
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
