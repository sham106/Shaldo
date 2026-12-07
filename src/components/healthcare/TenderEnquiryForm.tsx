import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { CheckCircle2, Mail, MessageCircle } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { submitForm, type FormSubmissionResult } from '@/src/lib/forms';

const tenderSchema = z.object({
  organization: z
    .string()
    .trim()
    .min(2, 'Please enter your hospital, ministry, or institution name.'),
  sector: z.enum(['public-hospital', 'private-clinic', 'laboratory', 'regional-ngo']),
  contactName: z.string().trim().min(2, 'Please enter a procurement contact name.'),
  email: z.string().trim().email('Please enter a valid email address.'),
  phone: z.string().trim().optional(),
  tenderReference: z.string().trim().optional(),
  deadline: z.string().trim().optional(),
  scope: z
    .string()
    .trim()
    .min(10, 'Please summarize the required items or tender specifications.'),
});

type TenderFormValues = z.infer<typeof tenderSchema>;

export function TenderEnquiryForm() {
  const { i18n } = useTranslation();
  const isFr = i18n.language?.startsWith('fr');
  const [result, setResult] = useState<FormSubmissionResult | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<TenderFormValues>({
    resolver: zodResolver(tenderSchema),
    defaultValues: {
      sector: 'public-hospital',
    },
  });

  const onSubmit = async (values: TenderFormValues) => {
    const sectorLabels: Record<TenderFormValues['sector'], string> = {
      'public-hospital': 'Public Hospital / Ministry Procurement',
      'private-clinic': 'Private Clinic / Medical Group',
      laboratory: 'Diagnostic Laboratory Network',
      'regional-ngo': 'Regional / Indian Ocean Health Programme',
    };

    const message = [
      `Institution Sector: ${sectorLabels[values.sector]}`,
      values.tenderReference ? `Tender Ref: ${values.tenderReference}` : null,
      values.deadline ? `Submission Deadline: ${values.deadline}` : null,
      '',
      `Scope & Technical Requirements:\n${values.scope}`,
    ]
      .filter((line): line is string => line !== null)
      .join('\n');

    const response = await submitForm({
      formType: 'tender',
      division: 'healthcare',
      name: values.contactName,
      email: values.email,
      phone: values.phone,
      organization: values.organization,
      subject: `Shaldo Healthcare Tender Enquiry — ${values.organization}${
        values.tenderReference ? ` (${values.tenderReference})` : ''
      }`,
      message,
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
            className="mt-0.5 h-6 w-6 shrink-0 text-healthcare"
            aria-hidden="true"
          />
          <div>
            <p className="text-xs font-semibold text-healthcare tabular-nums">
              {isFr ? 'Référence dossier' : 'Tender Reference'} ·{' '}
              {result.referenceId}
            </p>
            <h3 className="mt-1 font-serif text-2xl font-semibold text-navy">
              {isFr
                ? 'Votre dossier d’appel d’offres est prêt à être transmis.'
                : 'Your tender enquiry is ready to send.'}
            </h3>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-ink-muted">
              {isFr
                ? 'Transmettez ce récapitulatif directement par e-mail (où vous pourrez joindre le cahier des charges) ou via WhatsApp.'
                : 'Dispatch this summary via email (to attach full tender schedules) or directly via WhatsApp.'}
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <a
                href={result.mailtoUrl}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-healthcare px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-healthcare-dark"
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
                  reset();
                }}
                className="inline-flex min-h-[44px] items-center rounded-md border border-hairline bg-surface px-4 py-2.5 text-sm font-semibold text-ink hover:bg-surface-muted"
              >
                {isFr ? 'Nouvelle demande' : 'Submit another enquiry'}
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
            htmlFor="tender-org"
            className="block text-sm font-semibold text-ink"
          >
            {isFr ? 'Institution / Hôpital' : 'Institution or Hospital'} *
          </label>
          <input
            id="tender-org"
            type="text"
            {...register('organization')}
            className="mt-1.5 block min-h-[44px] w-full rounded-md border border-hairline bg-canvas px-3.5 py-2 text-sm text-ink focus:border-healthcare focus:outline-none"
          />
          {errors.organization && (
            <p className="mt-1.5 text-xs font-medium text-red-700">
              {errors.organization.message}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="tender-sector"
            className="block text-sm font-semibold text-ink"
          >
            {isFr ? 'Secteur' : 'Procurement Sector'} *
          </label>
          <select
            id="tender-sector"
            {...register('sector')}
            className="mt-1.5 block min-h-[44px] w-full rounded-md border border-hairline bg-canvas px-3.5 py-2 text-sm text-ink focus:border-healthcare focus:outline-none"
          >
            <option value="public-hospital">
              {isFr ? 'Hôpital Public / Ministère' : 'Public Hospital / Ministry'}
            </option>
            <option value="private-clinic">
              {isFr ? 'Clinique Privée' : 'Private Clinic / Medical Centre'}
            </option>
            <option value="laboratory">
              {isFr ? 'Laboratoire d’Analyses' : 'Diagnostic Laboratory'}
            </option>
            <option value="regional-ngo">
              {isFr ? 'Programme Régional Océan Indien' : 'Regional Indian Ocean Health Partner'}
            </option>
          </select>
        </div>

        <div>
          <label
            htmlFor="tender-contact"
            className="block text-sm font-semibold text-ink"
          >
            {isFr ? 'Responsable achats' : 'Procurement Officer Name'} *
          </label>
          <input
            id="tender-contact"
            type="text"
            {...register('contactName')}
            className="mt-1.5 block min-h-[44px] w-full rounded-md border border-hairline bg-canvas px-3.5 py-2 text-sm text-ink focus:border-healthcare focus:outline-none"
          />
          {errors.contactName && (
            <p className="mt-1.5 text-xs font-medium text-red-700">
              {errors.contactName.message}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="tender-email"
            className="block text-sm font-semibold text-ink"
          >
            {isFr ? 'E-mail' : 'Official Email'} *
          </label>
          <input
            id="tender-email"
            type="email"
            {...register('email')}
            className="mt-1.5 block min-h-[44px] w-full rounded-md border border-hairline bg-canvas px-3.5 py-2 text-sm text-ink focus:border-healthcare focus:outline-none"
          />
          {errors.email && (
            <p className="mt-1.5 text-xs font-medium text-red-700">
              {errors.email.message}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="tender-ref"
            className="block text-sm font-semibold text-ink"
          >
            {isFr ? 'Référence appel d’offres' : 'Tender Reference (optional)'}
          </label>
          <input
            id="tender-ref"
            type="text"
            {...register('tenderReference')}
            className="mt-1.5 block min-h-[44px] w-full rounded-md border border-hairline bg-canvas px-3.5 py-2 text-sm text-ink focus:border-healthcare focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="tender-deadline"
            className="block text-sm font-semibold text-ink"
          >
            {isFr ? 'Date limite de remise' : 'Submission Deadline (optional)'}
          </label>
          <input
            id="tender-deadline"
            type="date"
            {...register('deadline')}
            className="mt-1.5 block min-h-[44px] w-full rounded-md border border-hairline bg-canvas px-3.5 py-2 text-sm text-ink focus:border-healthcare focus:outline-none tabular-nums"
          />
        </div>

        <div className="sm:col-span-2">
          <label
            htmlFor="tender-scope"
            className="block text-sm font-semibold text-ink"
          >
            {isFr
              ? 'Lots, catégories ou spécifications'
              : 'Required items, quantities, or tender lot summary'}{' '}
            *
          </label>
          <textarea
            id="tender-scope"
            rows={4}
            {...register('scope')}
            className="mt-1.5 block w-full rounded-md border border-hairline bg-canvas px-3.5 py-2.5 text-sm leading-relaxed text-ink focus:border-healthcare focus:outline-none"
          />
          {errors.scope && (
            <p className="mt-1.5 text-xs font-medium text-red-700">
              {errors.scope.message}
            </p>
          )}
        </div>
      </div>

      <div className="mt-6 flex justify-end">
        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex min-h-[44px] items-center justify-center rounded-md bg-healthcare px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-healthcare-dark disabled:opacity-60"
        >
          {isFr ? 'Soumettre la demande d’appel d’offres' : 'Submit Tender Enquiry'}
        </button>
      </div>
    </form>
  );
}
