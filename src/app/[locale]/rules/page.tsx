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
  return buildPageMetadata(locale, '/rules', 'rulesTitle', 'rulesDescription');
}

export default async function RulesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'rulesPage' });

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

        <Section title={t('overviewTitle')} accent="var(--accent-cyan)">
          <p>{t('overviewContent')}</p>
        </Section>

        <Section title={t('setupTitle')} accent="var(--accent-lime)">
          <p>{t('setupPlayers')}</p>
          <p style={{ marginTop: 12 }}>{t('setupRoles')}</p>
          <p style={{ marginTop: 12 }}>{t('setupDeal')}</p>
        </Section>

        <Section title={t('nightTitle')} accent="var(--accent-purple)">
          <p>{t('nightContent')}</p>
        </Section>

        <Section title={t('dayTitle')} accent="var(--accent-orange)">
          <p>{t('dayContent')}</p>
        </Section>

        <Section title={t('voteTitle')} accent="var(--accent-red)">
          <p>{t('voteContent')}</p>
        </Section>

        <Section title={t('winTitle')} accent="var(--accent-moon)">
          <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: 10 }}>
            <li style={{ display: 'flex', gap: 8, alignItems: 'flex-start' }}>
              <span style={{ fontSize: 16 }}>🏘️</span>
              <span>{t('winVillage')}</span>
            </li>
            <li style={{ display: 'flex', gap: 8, alignItems: 'flex-start' }}>
              <span style={{ fontSize: 16 }}>🐺</span>
              <span>{t('winWerewolf')}</span>
            </li>
            <li style={{ display: 'flex', gap: 8, alignItems: 'flex-start' }}>
              <span style={{ fontSize: 16 }}>🪶</span>
              <span>{t('winTanner')}</span>
            </li>
          </ul>
        </Section>

        <Section title={t('tipsTitle')} accent="var(--accent-cyan)">
          <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: 10 }}>
            {(['tip1', 'tip2', 'tip3', 'tip4', 'tip5'] as const).map((key) => (
              <li key={key} style={{ display: 'flex', gap: 8, alignItems: 'flex-start' }}>
                <span style={{ color: 'var(--accent-moon)', flexShrink: 0 }}>✦</span>
                <span>{t(key)}</span>
              </li>
            ))}
          </ul>
        </Section>
      </main>
    </div>
  );
}

function Section({
  title,
  accent,
  children,
}: {
  title: string;
  accent: string;
  children: React.ReactNode;
}) {
  return (
    <section className="panel" style={{ padding: 20, marginBottom: 20 }}>
      <h2 style={{ fontSize: 16, fontWeight: 600, color: accent, marginBottom: 12 }}>
        {title}
      </h2>
      <div style={{ color: 'var(--text-secondary)', fontSize: 14, lineHeight: 1.8 }}>
        {children}
      </div>
    </section>
  );
}
