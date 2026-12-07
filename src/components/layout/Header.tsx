import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { PRIMARY_NAV_LINKS, SITE_CONFIG } from '@/src/data/site';
import { useSectionTheme } from '@/src/hooks/useSectionTheme';
import { LanguageToggle } from './LanguageToggle';

export function Header() {
  const { t } = useTranslation();
  const { pathname } = useLocation();
  const activeDivision = useSectionTheme();
  const [mobileOpen, setMobileOpen] = useState(false);

  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) {
      return;
    }

    const drawer = drawerRef.current;
    const focusableSelector =
      'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';
    const focusables = drawer
      ? Array.from(drawer.querySelectorAll<HTMLElement>(focusableSelector))
      : [];

    if (focusables.length > 0) {
      focusables[0].focus();
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
        menuButtonRef.current?.focus();
        return;
      }

      if (event.key === 'Tab' && focusables.length > 0) {
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const headerAccentClass =
    activeDivision === 'healthcare'
      ? 'border-b border-b-healthcare/25'
      : activeDivision === 'corporate'
        ? 'border-b border-b-gold/30'
        : 'border-b border-b-hairline/50';

  const ctaConfig =
    activeDivision === 'healthcare'
      ? {
          to: '/healthcare/products',
          label: t('common.requestQuote'),
          className:
            'bg-healthcare text-white hover:bg-healthcare-dark',
        }
      : {
          to: '/contact?intent=corporate',
          label: t('common.bookConsultation'),
          className:
            'bg-gold text-navy-deep hover:bg-gold-hover',
        };

  return (
    <>
      <header
        className={`sticky top-0 z-30 bg-surface/95 backdrop-blur-md transition-colors duration-200 ${headerAccentClass}`}
      >
        <div className="mx-auto flex h-16 max-w-[1240px] items-center justify-between gap-8 px-4 sm:h-[72px] sm:px-6 lg:px-8">
          {/* Zone 1: Brand logo with clear space */}
          <Link
            to="/"
            className="inline-flex shrink-0 items-center rounded-md p-1.5"
            aria-label={SITE_CONFIG.companyName}
          >
            <img
              src={SITE_CONFIG.logos.navy}
              alt={t('common.brandAlt')}
              width={64}
              height={64}
              className="h-14 w-14 object-contain sm:h-16 sm:w-16"
            />
          </Link>

          {/* Zone 2: Single-line navigation links */}
          <nav
            aria-label="Primary"
            className="hidden items-center gap-7 lg:flex"
          >
            {PRIMARY_NAV_LINKS.map((item) => (
              <NavLink
                key={item.key}
                to={item.path}
                className={({ isActive }) => {
                  const activeAccent =
                    item.division === 'healthcare'
                      ? 'text-healthcare border-healthcare'
                      : item.division === 'corporate'
                        ? 'text-gold-text border-gold'
                        : 'text-navy border-navy';

                  return `whitespace-nowrap shrink-0 border-b-2 py-1 text-sm font-semibold transition-colors duration-150 ${
                    isActive
                      ? activeAccent
                      : 'border-transparent text-ink-muted hover:border-hairline hover:text-ink'
                  }`;
                }}
              >
                {t(`nav.${item.key}`)}
              </NavLink>
            ))}
          </nav>

          {/* Zone 3: Persisted language toggle + single primary CTA */}
          <div className="hidden items-center gap-3 shrink-0 lg:flex">
            <LanguageToggle />
            <Link
              to={ctaConfig.to}
              className={`inline-flex min-h-[40px] items-center justify-center rounded-md px-4 py-2 text-sm font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 ${ctaConfig.className}`}
            >
              {ctaConfig.label}
            </Link>
          </div>

          {/* Mobile controls */}
          <div className="flex items-center gap-2.5 lg:hidden">
            <LanguageToggle />
            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label={t('common.menuOpen')}
              className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-hairline bg-surface text-ink transition-colors hover:bg-surface-muted"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile navigation drawer with focus trap */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="fixed inset-0 bg-navy-deep/45 backdrop-blur-xs"
            aria-hidden="true"
            onClick={() => {
              setMobileOpen(false);
              menuButtonRef.current?.focus();
            }}
          />
          <div
            id="mobile-navigation-drawer"
            ref={drawerRef}
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            className="fixed inset-y-0 right-0 flex w-full max-w-xs flex-col justify-between bg-surface p-6 shadow-xl"
          >
            <div>
              <div className="flex items-center justify-between border-b border-hairline pb-4">
                <Link
                  to="/"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex items-center p-1"
                >
                  <img
                    src={SITE_CONFIG.logos.navy}
                    alt={t('common.brandAlt')}
                    width={44}
                    height={44}
                    className="h-11 w-11 object-contain"
                  />
                </Link>
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    menuButtonRef.current?.focus();
                  }}
                  aria-label={t('common.menuClose')}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-hairline text-ink hover:bg-surface-muted"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              <nav aria-label="Mobile primary" className="mt-6 flex flex-col gap-1">
                {PRIMARY_NAV_LINKS.map((item) => (
                  <NavLink
                    key={item.key}
                    to={item.path}
                    onClick={() => setMobileOpen(false)}
                    className={({ isActive }) =>
                      `flex min-h-[44px] items-center rounded-md px-3 text-base font-semibold transition-colors ${
                        isActive
                          ? 'bg-surface-muted text-navy'
                          : 'text-ink-muted hover:bg-surface-muted hover:text-ink'
                      }`
                    }
                  >
                    {t(`nav.${item.key}`)}
                  </NavLink>
                ))}
                <NavLink
                  to="/contact"
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `flex min-h-[44px] items-center rounded-md px-3 text-base font-semibold transition-colors ${
                      isActive
                        ? 'bg-surface-muted text-navy'
                        : 'text-ink-muted hover:bg-surface-muted hover:text-ink'
                    }`
                  }
                >
                  {t('nav.contact')}
                </NavLink>
              </nav>
            </div>

            <div className="border-t border-hairline pt-5">
              <Link
                to={ctaConfig.to}
                onClick={() => setMobileOpen(false)}
                className={`flex min-h-[44px] w-full items-center justify-center rounded-md px-4 py-2.5 text-sm font-semibold transition-colors ${ctaConfig.className}`}
              >
                {ctaConfig.label}
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
