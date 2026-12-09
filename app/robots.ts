import type { MetadataRoute } from 'next';
import { baseUrl } from './metadata';

const TRAINING_BOTS = ['GPTBot', 'ClaudeBot', 'CCBot', 'Google-Extended', 'Applebot-Extended'];

const ALLOWED_BOTS = [
  'Googlebot',
  'OAI-SearchBot',
  'Claude-SearchBot',
  'PerplexityBot',
  'Applebot',
  'ChatGPT-User',
  'Claude-User',
  'Perplexity-User',
];

const PRIVATE_PATHS = ['/private/', '/admin/', '/api/'];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: '*', allow: '/', disallow: PRIVATE_PATHS },
      ...ALLOWED_BOTS.map((userAgent) => ({ userAgent, allow: '/', disallow: PRIVATE_PATHS })),
      ...TRAINING_BOTS.map((userAgent) => ({ userAgent, disallow: '/' })),
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
