import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';

const BASE_URL =
  process.env.NEXT_PUBLIC_APP_URL ||
  'https://one-night-wolf--onenight-werewolf-3dd14.us-east4.hosted.app';

export async function buildPageMetadata(
  locale: string,
  path: string,
  titleKey: string,
  descriptionKey: string,
): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: 'seo' });

  return {
    title: t(titleKey),
    description: t(descriptionKey),
    alternates: {
      canonical: `${BASE_URL}/${locale}${path}`,
      languages: {
        en: `${BASE_URL}/en${path}`,
        zh: `${BASE_URL}/zh${path}`,
        'x-default': `${BASE_URL}/en${path}`,
      },
    },
    openGraph: {
      title: t(titleKey),
      description: t(descriptionKey),
      locale,
      type: 'website',
    },
  };
}
