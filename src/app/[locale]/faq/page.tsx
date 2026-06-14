import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import { buildPageMetadata } from '@/lib/seo';
import Navbar from '@/components/ui/Navbar';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return buildPageMetadata(locale, '/faq', 'faqTitle', 'faqDescription');
}

const FAQ_KEYS = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10'] as const;

export default async function FaqPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'faqPage' });

  const faqItems = FAQ_KEYS.map((n) => ({
    question: t(`q${n}`),
    answer: t(`a${n}`),
  }));

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', background: 'var(--bg-base)' }}>
      <Navbar />

      <main style={{ flex: 1, maxWidth: 720, margin: '0 auto', width: '100%', padding: '32px 16px 64px' }}>
        <h1
          className="font-pixel text-glow-moon"
          style={{ fontSize: 22, color: 'var(--accent-moon)', marginBottom: 32, lineHeight: 1.5 }}
        >
          {t('heading')}
        </h1>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {faqItems.map((item, i) => (
            <article key={i} className="panel" style={{ padding: 20 }}>
              <h2 style={{ fontSize: 15, fontWeight: 600, color: 'var(--accent-cyan)', marginBottom: 10 }}>
                {item.question}
              </h2>
              <p style={{ color: 'var(--text-secondary)', fontSize: 14, lineHeight: 1.8, margin: 0 }}>
                {item.answer}
              </p>
            </article>
          ))}
        </div>
      </main>

      {/* FAQ structured data for rich snippets */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: faqItems.map((item) => ({
              '@type': 'Question',
              name: item.question,
              acceptedAnswer: {
                '@type': 'Answer',
                text: item.answer,
              },
            })),
          }),
        }}
      />
    </div>
  );
}
