import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import { buildPageMetadata } from '@/lib/seo';
import Navbar from '@/components/ui/Navbar';
import PlayNowButton from './PlayNowButton';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return buildPageMetadata(locale, '/how-to-play', 'howToPlayTitle', 'howToPlayDescription');
}

const STEPS = [
  { key: 'step1', icon: '⚙️' },
  { key: 'step2', icon: '🎭' },
  { key: 'step3', icon: '🌙' },
  { key: 'step4', icon: '☀️' },
  { key: 'step5', icon: '🗳️' },
] as const;

const WHY_ITEMS = [
  { key: 'whyNoFriends', icon: '👤' },
  { key: 'whyPractice', icon: '🎯' },
  { key: 'whyFast', icon: '⚡' },
  { key: 'whyBrowser', icon: '🌐' },
] as const;

export default async function HowToPlayPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'howToPlayPage' });

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', background: 'var(--bg-base)' }}>
      <Navbar />

      <main style={{ flex: 1, maxWidth: 720, margin: '0 auto', width: '100%', padding: '32px 16px 64px' }}>
        <h1
          className="font-pixel text-glow-moon"
          style={{ fontSize: 22, color: 'var(--accent-moon)', marginBottom: 16, lineHeight: 1.5 }}
        >
          {t('heading')}
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: 15, lineHeight: 1.8, marginBottom: 32 }}>
          {t('intro')}
        </p>

        {/* Why play with AI */}
        <section className="panel" style={{ padding: 20, marginBottom: 24 }}>
          <h2 style={{ fontSize: 16, fontWeight: 600, color: 'var(--accent-cyan)', marginBottom: 16 }}>
            {t('whyTitle')}
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {WHY_ITEMS.map(({ key, icon }) => (
              <div key={key} style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                <span style={{ fontSize: 18, flexShrink: 0 }}>{icon}</span>
                <span style={{ color: 'var(--text-secondary)', fontSize: 14, lineHeight: 1.7 }}>
                  {t(key)}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* Step-by-step */}
        <h2
          className="font-pixel"
          style={{ fontSize: 16, color: 'var(--accent-moon)', marginBottom: 16 }}
        >
          {t('stepsTitle')}
        </h2>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 16, marginBottom: 32 }}>
          {STEPS.map(({ key, icon }) => (
            <article key={key} className="panel" style={{ padding: 20 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
                <span style={{ fontSize: 22 }}>{icon}</span>
                <h3 style={{ fontSize: 15, fontWeight: 600, color: 'var(--accent-lime)', margin: 0 }}>
                  {t(`${key}Title`)}
                </h3>
              </div>
              <p style={{ color: 'var(--text-secondary)', fontSize: 14, lineHeight: 1.8, margin: 0 }}>
                {t(`${key}Desc`)}
              </p>
            </article>
          ))}
        </div>

        {/* CTA */}
        <section
          className="panel-raised"
          style={{ padding: 32, textAlign: 'center' }}
        >
          <div style={{ fontSize: 36, marginBottom: 12 }}>🐺</div>
          <h2 className="font-pixel" style={{ fontSize: 18, color: 'var(--accent-moon)', marginBottom: 8 }}>
            {t('ctaTitle')}
          </h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: 14, marginBottom: 20 }}>
            {t('ctaDesc')}
          </p>
          <PlayNowButton label={t('ctaButton')} />
        </section>
      </main>
    </div>
  );
}
