import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { CheckCircle2, Mail, MessageCircle } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { submitForm, type FormSubmissionResult } from '@/src/lib/forms';

const consultationSchema = z.object({
  name: z.string().trim().min(2, 'Please enter your full name.'),
  email: z.string().trim().email('Please enter a valid email address.'),
  phone: z.string().trim().optional(),
  organization: z.string().trim().optional(),
  focus: z.enum(['corporate', 'immigration', 'combined']),
  message: z
    .string()
    .trim()
    .min(10, 'Please share a brief overview (at least 10 characters).'),
});

type ConsultationValues = z.infer<typeof consultationSchema>;

interface ConsultationFormProps {
  defaultFocus?: 'corporate' | 'immigration' | 'combined';
  prefilledNote?: string;
}

export function ConsultationForm({
  defaultFocus = 'corporate',
  prefilledNote = '',
}: ConsultationFormProps) {
  const { i18n } = useTranslation();
  const isFr = i18n.language?.startsWith('fr');
  const [result, setResult] = useState<FormSubmissionResult | null>(null);

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ConsultationValues>({
    resolver: zodResolver(consultationSchema),
    defaultValues: {
      focus: defaultFocus,
      message: prefilledNote,
    },
  });

  useEffect(() => {
    setValue('focus', defaultFocus);
  }, [defaultFocus, setValue]);

  useEffect(() => {
    if (prefilledNote) {
      setValue('message', prefilledNote);
      setResult(null);
    }
  }, [prefilledNote, setValue]);

  const onSubmit = async (values: ConsultationValues) => {
    const focusLabels: Record<ConsultationValues['focus'], string> = {
      corporate: 'Corporate Incorporation & Compliance',
      immigration: 'Immigration & Permit Advisory',
      combined: 'Combined Company Setup & Permit Facilitation',
    };

    const response = await submitForm({
      formType: 'consultation',
      division: 'corporate',
      name: values.name,
      email: values.email,
      phone: values.phone,
      organization: values.organization,
      subject: `Shaldo Corporate Consultation — ${focusLabels[values.focus]}`,
      message: `Focus: ${focusLabels[values.focus]}\n\n${values.message}`,
    });

    setResult(response);
  };

  if (result) {
    return (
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
            <p className="text-xs font-semibold tracking-wide text-gold-text tabular-nums">
              {isFr ? 'Référence dossier' : 'Enquiry Reference'} · {result.referenceId}
            </p>
            <h3 className="mt-1 font-serif text-2xl font-semibold text-navy">
              {isFr
                ? 'Votre demande de consultation est prête à être transmise.'
                : 'Your consultation request is ready to send.'}
            </h3>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-ink-muted">
              {isFr
                ? 'Choisissez votre canal préféré ci-dessous pour envoyer ces informations préremplies directement à notre équipe à Maurice.'
                : 'Select your preferred channel below to send your validated summary directly to our Mauritius advisory desk.'}
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={result.mailtoUrl}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-gold px-5 py-2.5 text-sm font-semibold text-navy-deep transition-colors hover:bg-gold-hover"
              >
                <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{isFr ? 'Envoyer par e-mail' : 'Send via Email'}</span>
              </a>
              <a
                href={result.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-navy px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-navy-deep"
              >
                <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{isFr ? 'Envoyer sur WhatsApp' : 'Send via WhatsApp'}</span>
              </a>
              <button
                type="button"
                onClick={() => {
                  setResult(null);
                  reset({ focus: defaultFocus, message: '' });
                }}
                className="inline-flex min-h-[44px] items-center rounded-md border border-hairline bg-surface px-4 py-2.5 text-sm font-semibold text-ink transition-colors hover:bg-surface-muted"
              >
                {isFr ? 'Nouvelle demande' : 'Start another request'}
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="rounded-xl border border-hairline bg-surface p-6 sm:p-8"
    >
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="consult-name"
            className="block text-sm font-semibold text-ink"
          >
            {isFr ? 'Nom complet' : 'Full name'} *
          </label>
          <input
            id="consult-name"
            type="text"
            autoComplete="name"
            {...register('name')}
            className="mt-1.5 block min-h-[44px] w-full rounded-md border border-hairline bg-canvas px-3.5 py-2 text-sm text-ink placeholder:text-ink-subtle focus:border-navy focus:outline-none"
            placeholder={isFr ? 'Votre nom et prénom' : 'e.g. Jean-Marc Laurent'}
          />
          {errors.name && (
            <p className="mt-1.5 text-xs font-medium text-red-700">
              {errors.name.message}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="consult-email"
            className="block text-sm font-semibold text-ink"
          >
            {isFr ? 'Adresse e-mail' : 'Email address'} *
          </label>
          <input
            id="consult-email"
            type="email"
            autoComplete="email"
            {...register('email')}
            className="mt-1.5 block min-h-[44px] w-full rounded-md border border-hairline bg-canvas px-3.5 py-2 text-sm text-ink placeholder:text-ink-subtle focus:border-navy focus:outline-none"
            placeholder="name@company.com"
          />
          {errors.email && (
            <p className="mt-1.5 text-xs font-medium text-red-700">
              {errors.email.message}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="consult-phone"
            className="block text-sm font-semibold text-ink"
          >
            {isFr ? 'Téléphone / WhatsApp' : 'Phone / WhatsApp'}
          </label>
          <input
            id="consult-phone"
            type="tel"
            autoComplete="tel"
            {...register('phone')}
            className="mt-1.5 block min-h-[44px] w-full rounded-md border border-hairline bg-canvas px-3.5 py-2 text-sm text-ink placeholder:text-ink-subtle focus:border-navy focus:outline-none"
            placeholder="+230 5..."
          />
        </div>

        <div>
          <label
            htmlFor="consult-focus"
            className="block text-sm font-semibold text-ink"
          >
            {isFr ? 'Objet principal' : 'Advisory focus'} *
          </label>
          <select
            id="consult-focus"
            {...register('focus')}
            className="mt-1.5 block min-h-[44px] w-full rounded-md border border-hairline bg-canvas px-3.5 py-2 text-sm text-ink focus:border-navy focus:outline-none"
          >
            <option value="corporate">
              {isFr
                ? 'Constitution & Conformité (CBRIS / MRA)'
                : 'Company Incorporation & Compliance'}
            </option>
            <option value="immigration">
              {isFr
                ? 'Permis d’Occupation & Résidence (EDB)'
                : 'Occupation & Residence Permits (EDB)'}
            </option>
            <option value="combined">
              {isFr
                ? 'Création de Société + Permis Expatriés'
                : 'Combined Company Setup & Permit Filing'}
            </option>
          </select>
        </div>

        <div className="sm:col-span-2">
          <label
            htmlFor="consult-org"
            className="block text-sm font-semibold text-ink"
          >
            {isFr
              ? 'Société / Projet (optionnel)'
              : 'Company or project name (optional)'}
          </label>
          <input
            id="consult-org"
            type="text"
            {...register('organization')}
            className="mt-1.5 block min-h-[44px] w-full rounded-md border border-hairline bg-canvas px-3.5 py-2 text-sm text-ink placeholder:text-ink-subtle focus:border-navy focus:outline-none"
          />
        </div>

        <div className="sm:col-span-2">
          <label
            htmlFor="consult-message"
            className="block text-sm font-semibold text-ink"
          >
            {isFr ? 'Détails de votre besoin' : 'Brief summary of your requirements'} *
          </label>
          <textarea
            id="consult-message"
            rows={4}
            {...register('message')}
            className="mt-1.5 block w-full rounded-md border border-hairline bg-canvas px-3.5 py-2.5 text-sm leading-relaxed text-ink placeholder:text-ink-subtle focus:border-navy focus:outline-none"
            placeholder={
              isFr
                ? 'Décrivez votre projet de société, vos besoins comptables ou la catégorie de permis envisagée...'
                : 'Describe your planned company structure, compliance needs, or target permit timeline...'
            }
          />
          {errors.message && (
            <p className="mt-1.5 text-xs font-medium text-red-700">
              {errors.message.message}
            </p>
          )}
        </div>
      </div>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-ink-muted">
          {isFr
            ? 'Aucun paiement en ligne — génère un récapitulatif direct par e-mail ou WhatsApp.'
            : 'Validated client-side — generates a prefilled summary for direct email or WhatsApp dispatch.'}
        </p>
        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex min-h-[44px] items-center justify-center rounded-md bg-gold px-6 py-2.5 text-sm font-semibold text-navy-deep transition-colors hover:bg-gold-hover disabled:opacity-60 whitespace-nowrap shrink-0"
        >
          {isFr ? 'Préparer la demande' : 'Book a consultation'}
        </button>
      </div>
    </form>
  );
}
