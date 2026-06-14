import type { MetadataRoute } from 'next';

const BASE_URL =
  process.env.NEXT_PUBLIC_APP_URL ||
  'https://one-night-wolf--onenight-werewolf-3dd14.us-east4.hosted.app';

const locales = ['en', 'zh'] as const;

const publicPaths = [
  '',
  '/rules',
  '/roles',
  '/how-to-play',
  '/faq',
  '/about',
];

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = [];

  for (const path of publicPaths) {
    for (const locale of locales) {
      entries.push({
        url: `${BASE_URL}/${locale}${path}`,
        lastModified: new Date(),
        changeFrequency: path === '' ? 'weekly' : 'monthly',
        priority: path === '' ? 1.0 : 0.8,
        alternates: {
          languages: {
            en: `${BASE_URL}/en${path}`,
            zh: `${BASE_URL}/zh${path}`,
          },
        },
      });
    }
  }

  return entries;
}
