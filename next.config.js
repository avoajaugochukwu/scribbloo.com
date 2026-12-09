/** @type {import('next').NextConfig} */

// Blog consolidation: these near-duplicate "drawing ideas for beginners"
// variants were cannibalizing the pillar post and getting flagged
// "Crawled - currently not indexed" in Search Console. We 301 (308) them into
// the single canonical pillar to concentrate ranking signal. The matching MDX
// files have been removed so they also drop out of the sitemap.
const BLOG_PILLAR = '/blog/drawing-ideas-for-beginners';
const consolidatedBlogSlugs = [
  'easy-drawing-ideas-for-beginners',
  'simple-drawing-ideas-for-beginners',
  'sketch-drawing-ideas-for-beginners',
  'cool-drawing-ideas-for-beginners',
  'easy-sketch-drawing-ideas-for-beginners',
  'beginner-drawing-ideas',
  'drawing-ideas-for-beginners-easy-sketches-tutorials-tips',
];

// Long-lived cache headers. On Workers, files in public/ and _next/static are
// served by the assets binding, which ignores these; public/_headers repeats them there.
const securityHeaders = [
  { key: 'Strict-Transport-Security', value: 'max-age=31536000; includeSubDomains' },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
];

const cacheHeaders = [
  {
    source: '/(.*)\\.(jpg|jpeg|png|webp|svg|ico|gif)',
    headers: [
      { key: 'Cache-Control', value: 'public, max-age=604800, stale-while-revalidate=86400' },
    ],
  },
  {
    source: '/(.*)\\.(js|css)',
    headers: [
      { key: 'Cache-Control', value: 'public, max-age=31536000, immutable' },
    ],
  },
  {
    source: '/(.*)\\.(woff2|woff|ttf|eot|otf)',
    headers: [
      { key: 'Cache-Control', value: 'public, max-age=31536000, immutable' },
    ],
  },
  {
    source: '/(.*)\\.(pdf|txt)',
    headers: [
      { key: 'Cache-Control', value: 'public, max-age=604800, stale-while-revalidate=86400' },
    ],
  },
];

// Collection alias 308s, generated from content/categories frontmatter so they
// fire at the edge (no React render) and stay in sync with the tree. Each
// collection's `aliases` redirect <parent path>/<alias> -> its canonical path.
// (The catch-all route still resolves aliases at request time as a fallback for
// non-canonical leaf paths the edge can't know about — see lib/content/collections.ts.)
function collectionAliasRedirects() {
  const fs = require('node:fs');
  const path = require('node:path');
  const matter = require('gray-matter');
  const CP = path.join(__dirname, 'content', 'coloring-pages');
  const FAC = path.join(__dirname, 'content', 'facets');
  const out = [];

  // Walk the folder tree; a folder's _category.mdx aliases redirect
  // <parent path>/<alias> -> the folder's own canonical path.
  const walk = (absDir, rel) => {
    let entries;
    try {
      entries = fs.readdirSync(absDir, { withFileTypes: true });
    } catch {
      return;
    }
    const catFile = entries.find((e) => e.isFile() && e.name === '_category.mdx');
    if (rel.length && catFile) {
      const { aliases } = matter(fs.readFileSync(path.join(absDir, '_category.mdx'), 'utf8')).data;
      if (Array.isArray(aliases)) {
        const parent = rel.slice(0, -1).join('/');
        const destination = `/coloring-pages/${rel.join('/')}`;
        for (const alias of aliases) {
          const source = `/coloring-pages/${parent ? parent + '/' : ''}${alias}`;
          if (source !== destination) out.push({ source, destination, permanent: true });
        }
      }
    }
    for (const e of entries) if (e.isDirectory()) walk(path.join(absDir, e.name), [...rel, e.name]);
  };
  walk(CP, []);

  // Facets are flat at /coloring-pages/<slug>.
  try {
    for (const f of fs.readdirSync(FAC).filter((n) => n.endsWith('.mdx'))) {
      const d = matter(fs.readFileSync(path.join(FAC, f), 'utf8')).data;
      const slug = d.slug || f.slice(0, -4);
      for (const alias of Array.isArray(d.aliases) ? d.aliases : []) {
        if (alias !== slug) out.push({ source: `/coloring-pages/${alias}`, destination: `/coloring-pages/${slug}`, permanent: true });
      }
    }
  } catch {
    /* no facets dir */
  }
  return out;
}

const nextConfig = {
  // No optimizer on Cloudflare Workers (no sharp); images are pre-sized webp files.
  images: { unoptimized: true },
  async redirects() {
    return [
      ...consolidatedBlogSlugs.map((slug) => ({
        source: `/blog/${slug}`,
        destination: BLOG_PILLAR,
        permanent: true,
      })),
      // Drawing-ideas synonym folds: one canonical listicle, 308 the synonym slug.
      { source: '/drawing-ideas/autumn', destination: '/drawing-ideas/fall', permanent: true },
      // Pre-2026 flat category URL that still has Google impressions.
      { source: '/coloring-pages/unicorn', destination: '/coloring-pages/fantasy/unicorn', permanent: true },
      ...collectionAliasRedirects(),
    ];
  },
  poweredByHeader: false,
  // ~990 prerendered pages; the default 60 s per page times out on a busy machine.
  staticPageGenerationTimeout: 180,
  async headers() {
    return [...cacheHeaders, { source: '/(.*)', headers: securityHeaders }];
  },
};

module.exports = nextConfig;
