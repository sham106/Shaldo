import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  CheckCircle2,
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { SeoHead } from '@/src/components/ui/SeoHead';
import { SITE_CONFIG } from '@/src/data/site';
import { submitForm, type FormSubmissionResult } from '@/src/lib/forms';

const contactSchema = z.object({
  name: z.string().trim().min(2, 'Please enter your full name.'),
  email: z.string().trim().email('Please enter a valid email address.'),
  phone: z.string().trim().optional(),
  organization: z.string().trim().optional(),
  division: z.enum(['healthcare', 'corporate', 'general']),
  subject: z.string().trim().min(3, 'Please enter a brief subject.'),
  message: z
    .string()
    .trim()
    .min(10, 'Please enter your message (at least 10 characters).'),
});

type ContactFormValues = z.infer<typeof contactSchema>;

function resolveInitialDivision(
  intent: string | null
): 'healthcare' | 'corporate' | 'general' {
  if (intent === 'healthcare') return 'healthcare';
  if (intent === 'corporate' || intent === 'immigration') return 'corporate';
  return 'general';
}

export default function ContactPage() {
  const { t, i18n } = useTranslation();
  const isFr = i18n.language?.startsWith('fr');
  const [searchParams] = useSearchParams();
  const [result, setResult] = useState<FormSubmissionResult | null>(null);

  const initialDivision = resolveInitialDivision(searchParams.get('intent'));

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      division: initialDivision,
    },
  });

  useEffect(() => {
    setValue('division', initialDivision);
  }, [initialDivision, setValue]);

  const onSubmit = async (values: ContactFormValues) => {
    const response = await submitForm({
      formType: 'contact',
      division: values.division,
      name: values.name,
      email: values.email,
      phone: values.phone,
      organization: values.organization,
      subject: `Shaldo Ltd Enquiry — ${values.subject}`,
      message: values.message,
    });
    setResult(response);
  };

  const localBusinessJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: SITE_CONFIG.companyName,
    email: SITE_CONFIG.email,
    telephone: SITE_CONFIG.phones.map((p) => p.display),
    taxID: SITE_CONFIG.brn,
    address: SITE_CONFIG.addresses.map((addr) => ({
      '@type': 'PostalAddress',
      streetAddress: addr.street,
      addressCountry: 'MU',
    })),
    openingHours: ['Mo-Fr 08:30-16:30', 'Sa 09:00-12:00'],
  };

  return (
    <>
      <SeoHead
        title={t('routes.contact.title')}
        description={t('routes.contact.description')}
        jsonLd={localBusinessJsonLd}
      />

      {/* Page Header */}
      <section className="border-b border-hairline bg-surface">
        <div className="mx-auto max-w-[1240px] px-4 py-14 sm:px-6 lg:px-8 lg:py-18">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold tracking-wide text-navy tabular-nums">
              {t('routes.contact.kicker')} · BRN {SITE_CONFIG.brn}
            </p>
            <h1 className="mt-3 font-serif text-[clamp(2.25rem,4vw,3.5rem)] font-semibold leading-[1.1] text-navy">
              {t('routes.contact.heading')}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-ink-muted sm:text-lg">
              {isFr
                ? 'Nos bureaux de Highlands et Pinewood Garden, Wooton à Maurice répondent directement aux demandes Santé et Entreprise / Immigration.'
                : 'Reach our Mauritius offices in Highlands and Pinewood Garden, Wooton for Healthcare procurement or Corporate & Immigration advisory.'}
            </p>
          </div>
        </div>
      </section>

      {/* Direct Contact Details & Validated Form */}
      <section className="mx-auto max-w-[1240px] px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Contact Information Panel */}
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-xl border border-hairline bg-surface p-6 sm:p-7">
              <h2 className="font-serif text-2xl font-semibold text-navy">
                {isFr ? 'Coordonnées Directes' : 'Direct Mauritius Desk'}
              </h2>

              <dl className="mt-5 space-y-5 text-sm">
                <div className="flex items-start gap-3">
                  <Mail
                    className="mt-0.5 h-4 w-4 shrink-0 text-navy"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="text-xs font-semibold text-ink-muted">
                      {isFr ? 'E-mail' : 'Email'}
                    </dt>
                    <dd className="mt-0.5">
                      <a
                        href={`mailto:${SITE_CONFIG.email}`}
                        className="font-semibold text-navy hover:underline"
                      >
                        {SITE_CONFIG.email}
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone
                    className="mt-0.5 h-4 w-4 shrink-0 text-navy"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="text-xs font-semibold text-ink-muted">
                      {isFr ? 'Téléphone & WhatsApp' : 'Telephone & WhatsApp'}
                    </dt>
                    <dd className="mt-0.5 space-y-1 tabular-nums">
                      {SITE_CONFIG.phones.map((phone) => (
                        <div key={phone.raw}>
                          <a
                            href={`tel:+${phone.raw}`}
                            className="font-semibold text-navy hover:underline"
                          >
                            {phone.display}
                          </a>
                        </div>
                      ))}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin
                    className="mt-0.5 h-4 w-4 shrink-0 text-navy"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="text-xs font-semibold text-ink-muted">
                      {isFr ? 'Adresses à Maurice' : 'Office Addresses'}
                    </dt>
                    <dd className="mt-0.5 space-y-1 text-ink-muted">
                      <p>
                        {SITE_CONFIG.addresses[0].street},{' '}
                        {SITE_CONFIG.addresses[0].country}
                      </p>
                      <p>
                        {SITE_CONFIG.addresses[1].street},{' '}
                        {SITE_CONFIG.addresses[1].country}
                      </p>
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock
                    className="mt-0.5 h-4 w-4 shrink-0 text-navy"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="text-xs font-semibold text-ink-muted">
                      {isFr ? 'Horaires d’ouverture' : 'Opening Hours'}
                    </dt>
                    <dd className="mt-0.5 text-ink-muted tabular-nums">
                      <p>
                        {isFr
                          ? SITE_CONFIG.hours.weekdaysFr
                          : SITE_CONFIG.hours.weekdays}
                      </p>
                      <p>
                        {isFr
                          ? SITE_CONFIG.hours.saturdayFr
                          : SITE_CONFIG.hours.saturday}
                      </p>
                    </dd>
                  </div>
                </div>
              </dl>

              <div className="mt-6 border-t border-hairline pt-4 text-xs text-ink-muted tabular-nums">
                {SITE_CONFIG.companyName} · BRN {SITE_CONFIG.brn}
              </div>
            </div>
          </div>

          {/* Validated Contact Form */}
          <div className="lg:col-span-7">
            {result ? (
              <div
                role="status"
                aria-live="polite"
                className="rounded-xl border border-hairline bg-surface p-6 sm:p-8"
              >
                <div className="flex items-start gap-3">
                  <CheckCircle2
                    className="mt-0.5 h-6 w-6 shrink-0 text-navy"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs font-semibold text-gold-text tabular-nums">
                      {isFr ? 'Référence' : 'Reference'} · {result.referenceId}
                    </p>
                    <h2 className="mt-1 font-serif text-2xl font-semibold text-navy">
                      {isFr
                        ? 'Votre message est prêt à être envoyé.'
                        : 'Your enquiry is validated and ready to send.'}
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                      {isFr
                        ? 'Utilisez l’un des boutons ci-dessous pour envoyer ce message prérempli à notre équipe.'
                        : 'Choose your preferred channel below to send this prefilled message directly to our Mauritius team.'}
                    </p>
                    <div className="mt-6 flex flex-wrap gap-3">
                      <a
                        href={result.mailtoUrl}
                        className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-navy px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-navy-deep"
                      >
                        <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                        <span>{isFr ? 'Envoyer par e-mail' : 'Send via Email'}</span>
                      </a>
                      <a
                        href={result.whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-gold px-5 py-2.5 text-sm font-semibold text-navy-deep transition-colors hover:bg-gold-hover"
                      >
                        <MessageCircle
                          className="h-4 w-4 shrink-0"
                          aria-hidden="true"
                        />
                        <span>
                          {isFr ? 'Envoyer sur WhatsApp' : 'Send via WhatsApp'}
                        </span>
                      </a>
                      <button
                        type="button"
                        onClick={() => {
                          setResult(null);
                          reset({ division: initialDivision });
                        }}
                        className="inline-flex min-h-[44px] items-center rounded-md border border-hairline bg-surface px-4 py-2.5 text-sm font-semibold text-ink hover:bg-surface-muted"
                      >
                        {isFr ? 'Nouveau message' : 'Send another message'}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit(onSubmit)}
                noValidate
                className="rounded-xl border border-hairline bg-surface p-6 sm:p-8"
              >
                <h2 className="font-serif text-2xl font-semibold text-navy">
                  {isFr ? 'Écrire à Shaldo Ltd' : 'Send an Enquiry'}
                </h2>

                <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-sm font-semibold text-ink"
                    >
                      {isFr ? 'Nom complet' : 'Full name'} *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      autoComplete="name"
                      {...register('name')}
                      className="mt-1.5 block min-h-[44px] w-full rounded-md border border-hairline bg-canvas px-3.5 py-2 text-sm text-ink focus:border-navy focus:outline-none"
                    />
                    {errors.name && (
                      <p className="mt-1.5 text-xs font-medium text-red-700">
                        {errors.name.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-sm font-semibold text-ink"
                    >
                      {isFr ? 'E-mail' : 'Email address'} *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      autoComplete="email"
                      {...register('email')}
                      className="mt-1.5 block min-h-[44px] w-full rounded-md border border-hairline bg-canvas px-3.5 py-2 text-sm text-ink focus:border-navy focus:outline-none"
                    />
                    {errors.email && (
                      <p className="mt-1.5 text-xs font-medium text-red-700">
                        {errors.email.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-sm font-semibold text-ink"
                    >
                      {isFr ? 'Téléphone / WhatsApp' : 'Phone / WhatsApp'}
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      autoComplete="tel"
                      {...register('phone')}
                      className="mt-1.5 block min-h-[44px] w-full rounded-md border border-hairline bg-canvas px-3.5 py-2 text-sm text-ink focus:border-navy focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-division"
                      className="block text-sm font-semibold text-ink"
                    >
                      {isFr ? 'Division concernée' : 'Division'} *
                    </label>
                    <select
                      id="contact-division"
                      {...register('division')}
                      className="mt-1.5 block min-h-[44px] w-full rounded-md border border-hairline bg-canvas px-3.5 py-2 text-sm text-ink focus:border-navy focus:outline-none"
                    >
                      <option value="corporate">
                        {isFr
                          ? 'Entreprise & Immigration'
                          : 'Corporate & Immigration'}
                      </option>
                      <option value="healthcare">
                        {isFr ? 'Shaldo Santé (B2B)' : 'Shaldo Healthcare Supply'}
                      </option>
                      <option value="general">
                        {isFr ? 'Renseignement général' : 'General Enquiry'}
                      </option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-org"
                      className="block text-sm font-semibold text-ink"
                    >
                      {isFr
                        ? 'Organisation / Établissement'
                        : 'Company or facility (optional)'}
                    </label>
                    <input
                      id="contact-org"
                      type="text"
                      {...register('organization')}
                      className="mt-1.5 block min-h-[44px] w-full rounded-md border border-hairline bg-canvas px-3.5 py-2 text-sm text-ink focus:border-navy focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="block text-sm font-semibold text-ink"
                    >
                      {isFr ? 'Objet' : 'Subject'} *
                    </label>
                    <input
                      id="contact-subject"
                      type="text"
                      {...register('subject')}
                      className="mt-1.5 block min-h-[44px] w-full rounded-md border border-hairline bg-canvas px-3.5 py-2 text-sm text-ink focus:border-navy focus:outline-none"
                    />
                    {errors.subject && (
                      <p className="mt-1.5 text-xs font-medium text-red-700">
                        {errors.subject.message}
                      </p>
                    )}
                  </div>

                  <div className="sm:col-span-2">
                    <label
                      htmlFor="contact-message"
                      className="block text-sm font-semibold text-ink"
                    >
                      {isFr ? 'Votre message' : 'Message'} *
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      {...register('message')}
                      className="mt-1.5 block w-full rounded-md border border-hairline bg-canvas px-3.5 py-2.5 text-sm leading-relaxed text-ink focus:border-navy focus:outline-none"
                    />
                    {errors.message && (
                      <p className="mt-1.5 text-xs font-medium text-red-700">
                        {errors.message.message}
                      </p>
                    )}
                  </div>
                </div>

                <div className="mt-6 flex justify-end">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="inline-flex min-h-[44px] items-center justify-center rounded-md bg-navy px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-navy-deep disabled:opacity-60"
                  >
                    {isFr ? 'Préparer le message' : 'Submit Enquiry'}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>

        {/* Office Map Embed (Highlands & Pinewood Garden, Wooton, Mauritius) */}
        <div className="mt-12 overflow-hidden rounded-xl border border-hairline bg-surface">
          <div className="flex flex-col gap-2 border-b border-hairline px-6 py-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="font-serif text-2xl font-semibold text-navy">
                {isFr
                  ? 'Localisation — Highlands & Wooton, Île Maurice'
                  : 'Office Location — Highlands & Wooton, Mauritius'}
              </h2>
              <p className="text-xs text-ink-muted">
                Highlands, Mauritius · Pinewood Garden, Wooton, Mauritius
              </p>
            </div>
            <a
              href="https://www.openstreetmap.org/?mlat=-20.295&mlon=57.510#map=14/-20.295/57.510"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-navy hover:underline whitespace-nowrap shrink-0"
            >
              <span>
                {isFr ? 'Ouvrir la carte complète' : 'Open larger map'}
              </span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>

          <div className="aspect-[16/7] min-h-[260px] w-full bg-surface-muted">
            <iframe
              title="Map showing Highlands and Wooton in Mauritius"
              src="https://www.openstreetmap.org/export/embed.html?bbox=57.485%2C-20.315%2C57.535%2C-20.275&layer=mapnik&marker=-20.295%2C57.510"
              loading="lazy"
              className="h-full w-full border-0"
            />
          </div>
        </div>
      </section>
    </>
  );
}
