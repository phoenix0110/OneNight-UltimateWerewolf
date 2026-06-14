'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { useParams, usePathname, useRouter } from 'next/navigation';
import { useAuth } from '@/lib/auth-context';
import LanguageToggle from './LanguageToggle';
import UserDropdown from './UserDropdown';

const NAV_LINKS = [
  { key: 'rules', href: '/rules' },
  { key: 'roles', href: '/roles' },
  { key: 'howToPlay', href: '/how-to-play' },
  { key: 'faq', href: '/faq' },
] as const;

export default function Navbar({ onLoginRequest }: { onLoginRequest?: () => void }) {
  const t = useTranslations();
  const router = useRouter();
  const params = useParams();
  const pathname = usePathname();
  const locale = params.locale as string;
  const { user } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isActive = (href: string) => pathname === `/${locale}${href}`;

  return (
    <header
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 50,
        background: 'rgba(11, 16, 32, 0.92)',
        backdropFilter: 'blur(8px)',
        borderBottom: '1px solid var(--border-default)',
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '8px 16px',
          maxWidth: 1024,
          margin: '0 auto',
        }}
      >
        {/* Logo */}
        <button
          onClick={() => router.push(`/${locale}`)}
          className="font-pixel text-glow-moon"
          style={{
            background: 'none',
            border: 'none',
            color: 'var(--accent-moon)',
            fontSize: 12,
            cursor: 'pointer',
            whiteSpace: 'nowrap',
            padding: 0,
          }}
        >
          {t('common.appName')}
        </button>

        {/* Desktop nav */}
        <nav
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 4,
          }}
          className="navbar-desktop"
        >
          {NAV_LINKS.map(({ key, href }) => (
            <button
              key={key}
              onClick={() => router.push(`/${locale}${href}`)}
              style={{
                background: 'none',
                border: 'none',
                color: isActive(href) ? 'var(--accent-cyan)' : 'var(--text-muted)',
                fontSize: 12,
                cursor: 'pointer',
                padding: '6px 10px',
                borderRadius: 6,
                transition: 'color 0.15s',
                fontWeight: isActive(href) ? 600 : 400,
              }}
              onMouseEnter={(e) => {
                if (!isActive(href)) e.currentTarget.style.color = 'var(--text-primary)';
              }}
              onMouseLeave={(e) => {
                if (!isActive(href)) e.currentTarget.style.color = 'var(--text-muted)';
              }}
            >
              {t(`nav.${key}`)}
            </button>
          ))}
        </nav>

        {/* Right side */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <LanguageToggle />
          <div className="navbar-desktop">
            {user ? (
              <UserDropdown />
            ) : onLoginRequest ? (
              <button
                onClick={onLoginRequest}
                className="btn btn-ghost"
                style={{ fontSize: 12, minHeight: 36, padding: '6px 12px' }}
              >
                {t('common.login')}
              </button>
            ) : null}
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMobileOpen((v) => !v)}
            className="navbar-mobile-toggle btn btn-ghost"
            style={{ fontSize: 16, minHeight: 36, padding: '4px 8px' }}
            aria-label="Toggle menu"
          >
            {mobileOpen ? '✕' : '☰'}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <nav
          className="navbar-mobile-menu"
          style={{
            display: 'flex',
            flexDirection: 'column',
            padding: '8px 16px 16px',
            gap: 2,
            borderTop: '1px solid var(--border-default)',
          }}
        >
          {NAV_LINKS.map(({ key, href }) => (
            <button
              key={key}
              onClick={() => {
                setMobileOpen(false);
                router.push(`/${locale}${href}`);
              }}
              style={{
                background: isActive(href) ? 'rgba(89, 208, 255, 0.08)' : 'none',
                border: 'none',
                color: isActive(href) ? 'var(--accent-cyan)' : 'var(--text-secondary)',
                fontSize: 13,
                cursor: 'pointer',
                padding: '10px 12px',
                borderRadius: 6,
                textAlign: 'left',
                fontWeight: isActive(href) ? 600 : 400,
              }}
            >
              {t(`nav.${key}`)}
            </button>
          ))}
          {!user && onLoginRequest && (
            <button
              onClick={() => {
                setMobileOpen(false);
                onLoginRequest();
              }}
              className="btn btn-ghost"
              style={{ fontSize: 13, justifyContent: 'flex-start', padding: '10px 12px' }}
            >
              {t('common.login')}
            </button>
          )}
          {user && (
            <div style={{ padding: '4px 0' }}>
              <UserDropdown />
            </div>
          )}
        </nav>
      )}

      <style>{`
        .navbar-mobile-toggle { display: none; }
        .navbar-mobile-menu { display: none; }

        @media (max-width: 640px) {
          .navbar-desktop { display: none !important; }
          .navbar-mobile-toggle { display: inline-flex !important; }
          .navbar-mobile-menu { display: flex !important; }
        }
      `}</style>
    </header>
  );
}
