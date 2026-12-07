import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { FOOTER_LINKS, SITE_CONFIG } from '@/src/data/site';

export function Footer() {
  const { t, i18n } = useTranslation();
  const isFrench = i18n.language?.startsWith('fr');
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-navy-deep bg-navy text-white">
      <div className="mx-auto max-w-[1240px] px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Brand Column with white logo and clear space */}
          <div className="lg:col-span-4">
            <Link
              to="/"
              className="inline-block rounded-md p-2 -ml-2"
              aria-label={SITE_CONFIG.companyName}
            >
              <img
                src={SITE_CONFIG.logos.white}
                alt={t('common.brandAlt')}
                width={80}
                height={80}
                loading="lazy"
                className="h-20 w-20 object-contain"
              />
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/80">
              {t('footer.summary')}
            </p>
            <p className="mt-4 text-xs font-medium tracking-wide text-white/70 tabular-nums">
              {t('footer.brnLabel')}: {SITE_CONFIG.brn} · {SITE_CONFIG.jurisdiction}
            </p>
          </div>

          {/* Healthcare Division Links */}
          <div className="lg:col-span-2">
            <h2 className="font-serif text-lg font-semibold tracking-wide text-white">
              {t('footer.healthcareHeading')}
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-white/80">
              {FOOTER_LINKS.healthcare.map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className="inline-block py-0.5 transition-colors hover:text-white"
                  >
                    {t(`footer.${item.key}`)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Corporate & Immigration Division Links */}
          <div className="lg:col-span-3">
            <h2 className="font-serif text-lg font-semibold tracking-wide text-white">
              {t('footer.corporateHeading')}
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-white/80">
              {FOOTER_LINKS.corporate.map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className="inline-block py-0.5 transition-colors hover:text-white"
                  >
                    {t(`footer.${item.key}`)}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  to="/about"
                  className="inline-block py-0.5 transition-colors hover:text-white"
                >
                  {t('footer.aboutShaldo')}
                </Link>
              </li>
            </ul>
          </div>

          {/* Direct Mauritius Contact & Office Hours */}
          <div className="lg:col-span-3">
            <h2 className="font-serif text-lg font-semibold tracking-wide text-white">
              {t('footer.companyHeading')}
            </h2>
            <address className="mt-4 space-y-2.5 text-sm not-italic text-white/80">
              <p>
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="transition-colors hover:text-white"
                >
                  {SITE_CONFIG.email}
                </a>
              </p>
              <p className="space-x-2 tabular-nums">
                {SITE_CONFIG.phones.map((phone, index) => (
                  <span key={phone.raw}>
                    {index > 0 && <span aria-hidden="true">· </span>}
                    <a
                      href={`tel:+${phone.raw}`}
                      className="transition-colors hover:text-white"
                    >
                      {phone.display}
                    </a>
                  </span>
                ))}
              </p>
              <p className="pt-1 leading-relaxed text-white/75">
                {SITE_CONFIG.addresses[0].street}, {SITE_CONFIG.addresses[0].country}
                <br />
                {SITE_CONFIG.addresses[1].street}, {SITE_CONFIG.addresses[1].country}
              </p>
              <p className="pt-1 text-xs leading-relaxed text-white/70 tabular-nums">
                {t('footer.hoursLabel')}:{' '}
                {isFrench ? SITE_CONFIG.hours.weekdaysFr : SITE_CONFIG.hours.weekdays}{' '}
                · {isFrench ? SITE_CONFIG.hours.saturdayFr : SITE_CONFIG.hours.saturday}
              </p>
            </address>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/15 pt-6 text-xs text-white/70 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {currentYear} {SITE_CONFIG.companyName}. {t('footer.rights')}
          </p>
          <p>{t('footer.compliantNote')}</p>
        </div>
      </div>
    </footer>
  );
}
