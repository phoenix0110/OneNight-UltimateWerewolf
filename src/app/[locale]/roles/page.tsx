import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import { buildPageMetadata } from '@/lib/seo';
import Navbar from '@/components/ui/Navbar';

const ROLES = [
  { id: 'werewolf', emoji: '🐺', team: 'werewolf' },
  { id: 'minion', emoji: '🦇', team: 'werewolf' },
  { id: 'seer', emoji: '🔮', team: 'village' },
  { id: 'robber', emoji: '🗡️', team: 'village' },
  { id: 'troublemaker', emoji: '🔄', team: 'village' },
  { id: 'villager', emoji: '🏠', team: 'village' },
  { id: 'insomniac', emoji: '👁️', team: 'village' },
  { id: 'drunk', emoji: '🍺', team: 'village' },
  { id: 'hunter', emoji: '🏹', team: 'village' },
  { id: 'mason', emoji: '🤝', team: 'village' },
  { id: 'tanner', emoji: '🪶', team: 'solo' },
  { id: 'doppelganger', emoji: '🪞', team: 'solo' },
] as const;

const TEAM_COLORS: Record<string, string> = {
  werewolf: 'var(--accent-red)',
  village: 'var(--accent-lime)',
  solo: 'var(--accent-orange)',
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return buildPageMetadata(locale, '/roles', 'rolesTitle', 'rolesDescription');
}

export default async function RolesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'rolesPage' });
  const tr = await getTranslations({ locale, namespace: 'roles' });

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

        {/* Teams overview */}
        <section className="panel" style={{ padding: 20, marginBottom: 20 }}>
          <h2 style={{ fontSize: 16, fontWeight: 600, color: 'var(--accent-cyan)', marginBottom: 16 }}>
            {t('teamsTitle')}
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <TeamBlock
              title={t('teamVillageTitle')}
              desc={t('teamVillageDesc')}
              color="var(--accent-lime)"
              emoji="🏘️"
            />
            <TeamBlock
              title={t('teamWerewolfTitle')}
              desc={t('teamWerewolfDesc')}
              color="var(--accent-red)"
              emoji="🐺"
            />
            <TeamBlock
              title={t('teamSoloTitle')}
              desc={t('teamSoloDesc')}
              color="var(--accent-orange)"
              emoji="🪶"
            />
          </div>
        </section>

        {/* All roles */}
        <h2
          className="font-pixel"
          style={{ fontSize: 16, color: 'var(--accent-moon)', marginBottom: 16 }}
        >
          {t('allRolesTitle')}
        </h2>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {ROLES.map(({ id, emoji, team }) => (
            <article
              key={id}
              className="panel"
              style={{
                padding: 20,
                borderLeft: `3px solid ${TEAM_COLORS[team]}`,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
                <span style={{ fontSize: 24 }}>{emoji}</span>
                <h3 style={{ fontSize: 15, fontWeight: 600, color: 'var(--text-primary)', margin: 0 }}>
                  {tr(id)}
                </h3>
              </div>
              <p style={{ color: 'var(--text-muted)', fontSize: 13, marginBottom: 8 }}>
                {tr(`${id}Desc`)}
              </p>
              <p style={{ color: 'var(--text-secondary)', fontSize: 14, lineHeight: 1.7 }}>
                {t(`${id}Strategy`)}
              </p>
            </article>
          ))}
        </div>
      </main>
    </div>
  );
}

function TeamBlock({
  title,
  desc,
  color,
  emoji,
}: {
  title: string;
  desc: string;
  color: string;
  emoji: string;
}) {
  return (
    <div style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
      <span style={{ fontSize: 20, flexShrink: 0 }}>{emoji}</span>
      <div>
        <div style={{ fontSize: 14, fontWeight: 600, color, marginBottom: 4 }}>{title}</div>
        <div style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.7 }}>{desc}</div>
      </div>
    </div>
  );
}
