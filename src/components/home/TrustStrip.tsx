import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { HOME_DATA } from '@/src/data/home';

export function TrustStrip() {
  const { i18n, t } = useTranslation();
  const lang = i18n.language?.startsWith('fr') ? 'fr' : 'en';

  return (
    <section className="mx-auto max-w-[1240px] px-4 pb-16 pt-6 sm:px-6 lg:px-8 lg:pb-24">
      {/* Verified Mauritius Credentials Row */}
      <div className="rounded-xl border border-hairline bg-surface p-6 sm:p-8">
        <div className="flex flex-col gap-4 border-b border-hairline pb-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-xs font-semibold tracking-wide text-ink-muted">
              {HOME_DATA.trustStrip.kicker[lang]}
            </h2>
          </div>
          <Link
            to="/contact"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy transition-colors hover:text-healthcare whitespace-nowrap shrink-0"
          >
            <span>{t('footer.contactOffice')}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <dl className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {HOME_DATA.trustStrip.credentials.map((item) => (
            <div key={item.label.en} className="space-y-1.5">
              <dt className="text-xs font-medium text-ink-muted">
                {item.label[lang]}
              </dt>
              <dd className="font-serif text-2xl font-semibold text-navy tabular-nums">
                {item.value[lang]}
              </dd>
              <dd className="text-xs leading-relaxed text-ink-subtle tabular-nums">
                {item.detail[lang]}
              </dd>
            </div>
          ))}
        </dl>
      </div>

      {/* Clearly Marked Partner Logo & Testimonial Placeholders */}
      <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <p className="text-xs font-semibold tracking-wide text-ink-muted">
            {HOME_DATA.trustStrip.partnersHeading[lang]}
          </p>
          <div className="mt-4 grid grid-cols-2 gap-3">
            {HOME_DATA.trustStrip.partnerSlots.map((slot) => (
              <div
                key={slot.id}
                className="flex min-h-[88px] flex-col justify-center rounded-lg border border-dashed border-hairline bg-surface-muted/60 px-4 py-3"
              >
                <span className="text-xs font-semibold text-ink-muted">
                  {slot.slotLabel[lang]}
                </span>
                <span className="mt-1 text-xs text-ink-subtle">
                  {slot.sector[lang]}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-6">
          <p className="text-xs font-semibold tracking-wide text-ink-muted">
            {HOME_DATA.trustStrip.testimonialsHeading[lang]}
          </p>
          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {HOME_DATA.trustStrip.testimonialSlots.map((slot) => (
              <div
                key={slot.id}
                className="flex flex-col justify-between rounded-lg border border-dashed border-hairline bg-surface-muted/60 p-4"
              >
                <div>
                  <p className="text-xs font-semibold text-ink-muted">
                    {slot.slotLabel[lang]}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-ink-subtle">
                    {slot.guidanceText[lang]}
                  </p>
                </div>
                <p className="mt-3 border-t border-hairline pt-2 text-xs font-medium text-ink-muted">
                  {slot.divisionLabel[lang]}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
