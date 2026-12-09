import { Metadata } from "next";

export const baseUrl = 'https://scribbloo.com';

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: {
    template: '%s | Scribbloo',
    default: 'Scribbloo - Fun Coloring Pages for Kids & Adults',
  },
  description: 'Free printable coloring pages for kids and adults: animals, unicorns, mandalas and more. Download the PDF, print it, and color.',
  openGraph: {
    title: "Scribbloo - Fun Coloring Pages for Kids & Adults",
    description: "Free printable coloring pages for kids and adults: animals, unicorns, mandalas and more. Download the PDF, print it, and color.",
    siteName: "Scribbloo",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Scribbloo - Fun Coloring Pages for Kids & Adults",
    description: "Free printable coloring pages for kids and adults: animals, unicorns, mandalas and more. Download the PDF, print it, and color.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: "/favicon.ico",
    apple: "/apple-touch-icon.png",
    shortcut: "/favicon.ico",
  }
};

const TITLE_SUFFIX = ' | Scribbloo';
const TITLE_MAX = 65;

/** Drop the brand suffix when it would push the title past what search results show. */
export function fitTitle(title: string): Metadata['title'] {
  return title.length + TITLE_SUFFIX.length > TITLE_MAX ? { absolute: title } : title;
}

export function pageMetadata({
  title,
  description,
  path,
  type = 'website',
  image = '/og-image.png',
  publishedTime,
}: {
  title: string;
  description: string;
  path: string;
  type?: 'website' | 'article';
  image?: string;
  publishedTime?: string;
}): Metadata {
  const url = `${baseUrl}${path}`;
  return {
    title: fitTitle(title),
    description,
    alternates: { canonical: url },
    openGraph:
      type === 'article'
        ? { title, description, url, siteName: 'Scribbloo', type, images: [{ url: image }], publishedTime }
        : { title, description, url, siteName: 'Scribbloo', type, images: [{ url: image }] },
    twitter: { card: 'summary_large_image', title, description, images: [image] },
  };
}
