import { useEffect, useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  CheckCircle2,
  Mail,
  MessageCircle,
  Minus,
  Plus,
  Trash2,
  X,
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useRfqStore } from '@/src/store/useRfqStore';
import { submitForm, type FormSubmissionResult } from '@/src/lib/forms';

const rfqFormSchema = z.object({
  facilityName: z
    .string()
    .trim()
    .min(2, 'Please enter your hospital, clinic, or organization name.'),
  contactName: z.string().trim().min(2, 'Please enter a contact name.'),
  email: z.string().trim().email('Please enter a valid email address.'),
  phone: z.string().trim().optional(),
  notes: z.string().trim().optional(),
});

type RfqFormValues = z.infer<typeof rfqFormSchema>;

export function RfqDrawer() {
  const { i18n } = useTranslation();
  const isFr = i18n.language?.startsWith('fr');

  const {
    items,
    isDrawerOpen,
    closeDrawer,
    updateQuantity,
    removeItem,
    clearItems,
  } = useRfqStore();

  const drawerRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const [submission, setSubmission] = useState<FormSubmissionResult | null>(
    null
  );

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<RfqFormValues>({
    resolver: zodResolver(rfqFormSchema),
  });

  useEffect(() => {
    if (!isDrawerOpen) {
      return;
    }

    previousFocusRef.current = document.activeElement as HTMLElement | null;
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeDrawer();
        return;
      }

      if (event.key === 'Tab' && drawerRef.current) {
        const focusables = Array.from(
          drawerRef.current.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])'
          )
        );
        if (focusables.length === 0) return;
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
      previousFocusRef.current?.focus();
    };
  }, [isDrawerOpen, closeDrawer]);

  if (!isDrawerOpen) {
    return null;
  }

  const onSubmit = async (values: RfqFormValues) => {
    const itemLines = items.map(
      (item) =>
        `- ${item.sku} | ${item.name} (${item.category}) × ${item.quantity}`
    );

    const message = [
      'B2B Request for Quotation (No pricing implied)',
      `Facility / Organization: ${values.facilityName}`,
      '',
      'Requested Items:',
      ...itemLines,
      '',
      values.notes ? `Delivery / Tender Notes:\n${values.notes}` : '',
    ]
      .filter(Boolean)
      .join('\n');

    const response = await submitForm({
      formType: 'quote',
      division: 'healthcare',
      name: values.contactName,
      email: values.email,
      phone: values.phone,
      organization: values.facilityName,
      subject: `Shaldo Healthcare RFQ — ${values.facilityName} (${items.length} line items)`,
      message,
    });

    setSubmission(response);
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div
        className="fixed inset-0 bg-navy-deep/45 backdrop-blur-xs"
        aria-hidden="true"
        onClick={closeDrawer}
      />

      <div
        ref={drawerRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="rfq-drawer-title"
        className="relative z-10 flex h-full w-full max-w-lg flex-col bg-surface shadow-2xl"
      >
        {/* Drawer Header */}
        <div className="flex items-center justify-between border-b border-hairline px-6 py-4">
          <div>
            <p className="text-xs font-semibold tracking-wide text-healthcare">
              Shaldo Healthcare · B2B RFQ
            </p>
            <h2
              id="rfq-drawer-title"
              className="font-serif text-2xl font-semibold text-navy"
            >
              {isFr ? 'Demande de Devis' : 'Quote Request Basket'}
            </h2>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={closeDrawer}
            aria-label={isFr ? 'Fermer le panier devis' : 'Close quote basket'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-hairline text-ink hover:bg-surface-muted"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Drawer Body */}
        <div className="flex-1 overflow-y-auto px-6 py-6">
          {submission ? (
            <div
              role="status"
              aria-live="polite"
              className="rounded-xl border border-hairline bg-healthcare-tint/45 p-6"
            >
              <div className="flex items-start gap-3">
                <CheckCircle2
                  className="mt-0.5 h-6 w-6 shrink-0 text-healthcare"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-xs font-semibold text-healthcare tabular-nums">
                    {isFr ? 'Référence devis' : 'RFQ Reference'} ·{' '}
                    {submission.referenceId}
                  </p>
                  <h3 className="mt-1 font-serif text-2xl font-semibold text-navy">
                    {isFr
                      ? 'Votre demande de devis est prête.'
                      : 'Your B2B quote request is ready to dispatch.'}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                    {isFr
                      ? 'Envoyez la liste complète par e-mail ou WhatsApp à notre service achats médicaux.'
                      : 'Send your itemized schedule directly via email or WhatsApp to our healthcare supply desk.'}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-3">
                    <a
                      href={submission.mailtoUrl}
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-healthcare px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-healthcare-dark"
                    >
                      <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>{isFr ? 'Envoyer par e-mail' : 'Send via Email'}</span>
                    </a>
                    <a
                      href={submission.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-navy px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-navy-deep"
                    >
                      <MessageCircle
                        className="h-4 w-4 shrink-0"
                        aria-hidden="true"
                      />
                      <span>
                        {isFr ? 'Envoyer sur WhatsApp' : 'Send via WhatsApp'}
                      </span>
                    </a>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setSubmission(null);
                      clearItems();
                      reset();
                    }}
                    className="mt-5 text-xs font-semibold text-ink-muted underline hover:text-ink"
                  >
                    {isFr
                      ? 'Vider le panier et fermer la confirmation'
                      : 'Clear basket and start new RFQ'}
                  </button>
                </div>
              </div>
            </div>
          ) : items.length === 0 ? (
            <div className="rounded-xl border border-dashed border-hairline bg-canvas p-8 text-center">
              <p className="font-serif text-2xl font-semibold text-navy">
                {isFr
                  ? 'Votre sélection devis est vide.'
                  : 'Your quote basket is empty.'}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                {isFr
                  ? 'Ajoutez des consommables médicaux, équipements ou articles de laboratoire depuis le catalogue pour recevoir un devis B2B personnalisé.'
                  : 'Add medical consumables, hospital equipment, or laboratory items from the catalogue to build a B2B quotation request.'}
              </p>
            </div>
          ) : (
            <div className="space-y-8">
              {/* Itemized List */}
              <div>
                <div className="flex items-center justify-between">
                  <p className="text-xs font-semibold tracking-wide text-ink-muted tabular-nums">
                    {items.length}{' '}
                    {isFr ? 'référence(s) sélectionnée(s)' : 'line item(s)'}
                  </p>
                  <button
                    type="button"
                    onClick={clearItems}
                    className="text-xs font-semibold text-ink-muted underline hover:text-ink"
                  >
                    {isFr ? 'Tout retirer' : 'Clear all'}
                  </button>
                </div>

                <ul className="mt-3 divide-y divide-hairline rounded-xl border border-hairline bg-canvas">
                  {items.map((item) => (
                    <li
                      key={item.id}
                      className="flex items-start justify-between gap-3 p-4"
                    >
                      <div className="min-w-0">
                        <p className="text-xs font-medium text-healthcare tabular-nums">
                          {item.sku} · {item.category}
                        </p>
                        <p className="mt-0.5 text-sm font-semibold text-ink">
                          {item.name}
                        </p>
                      </div>

                      <div className="flex shrink-0 items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(item.id, item.quantity - 1)
                          }
                          aria-label={
                            isFr ? 'Diminuer la quantité' : 'Decrease quantity'
                          }
                          className="inline-flex h-8 w-8 items-center justify-center rounded border border-hairline bg-surface text-ink hover:bg-surface-muted"
                        >
                          <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                        <span className="min-w-[28px] text-center text-sm font-semibold text-ink tabular-nums">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(item.id, item.quantity + 1)
                          }
                          aria-label={
                            isFr ? 'Augmenter la quantité' : 'Increase quantity'
                          }
                          className="inline-flex h-8 w-8 items-center justify-center rounded border border-hairline bg-surface text-ink hover:bg-surface-muted"
                        >
                          <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          onClick={() => removeItem(item.id)}
                          aria-label={
                            isFr ? 'Retirer l’article' : 'Remove item'
                          }
                          className="ml-1 inline-flex h-8 w-8 items-center justify-center rounded text-ink-subtle hover:bg-surface-muted hover:text-red-700"
                        >
                          <Trash2 className="h-4 w-4" aria-hidden="true" />
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Quote Submission Form */}
              <form
                onSubmit={handleSubmit(onSubmit)}
                noValidate
                className="space-y-4 border-t border-hairline pt-6"
              >
                <h3 className="font-serif text-xl font-semibold text-navy">
                  {isFr
                    ? 'Coordonnées de l’établissement'
                    : 'Facility & Buyer Details'}
                </h3>

                <div>
                  <label
                    htmlFor="rfq-facility"
                    className="block text-xs font-semibold text-ink"
                  >
                    {isFr
                      ? 'Hôpital / Clinique / Laboratoire'
                      : 'Hospital / Clinic / Organization'}{' '}
                    *
                  </label>
                  <input
                    id="rfq-facility"
                    type="text"
                    {...register('facilityName')}
                    className="mt-1 block min-h-[42px] w-full rounded-md border border-hairline bg-canvas px-3 py-2 text-sm text-ink focus:border-healthcare focus:outline-none"
                  />
                  {errors.facilityName && (
                    <p className="mt-1 text-xs font-medium text-red-700">
                      {errors.facilityName.message}
                    </p>
                  )}
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="rfq-contact"
                      className="block text-xs font-semibold text-ink"
                    >
                      {isFr ? 'Nom du contact' : 'Buyer name'} *
                    </label>
                    <input
                      id="rfq-contact"
                      type="text"
                      {...register('contactName')}
                      className="mt-1 block min-h-[42px] w-full rounded-md border border-hairline bg-canvas px-3 py-2 text-sm text-ink focus:border-healthcare focus:outline-none"
                    />
                    {errors.contactName && (
                      <p className="mt-1 text-xs font-medium text-red-700">
                        {errors.contactName.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="rfq-phone"
                      className="block text-xs font-semibold text-ink"
                    >
                      {isFr ? 'Téléphone' : 'Phone / WhatsApp'}
                    </label>
                    <input
                      id="rfq-phone"
                      type="tel"
                      {...register('phone')}
                      className="mt-1 block min-h-[42px] w-full rounded-md border border-hairline bg-canvas px-3 py-2 text-sm text-ink focus:border-healthcare focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="rfq-email"
                    className="block text-xs font-semibold text-ink"
                  >
                    {isFr ? 'E-mail professionnel' : 'Work email'} *
                  </label>
                  <input
                    id="rfq-email"
                    type="email"
                    {...register('email')}
                    className="mt-1 block min-h-[42px] w-full rounded-md border border-hairline bg-canvas px-3 py-2 text-sm text-ink focus:border-healthcare focus:outline-none"
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs font-medium text-red-700">
                      {errors.email.message}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="rfq-notes"
                    className="block text-xs font-semibold text-ink"
                  >
                    {isFr
                      ? 'Précisions (tailles, fréquence, livraison)'
                      : 'Specifications or delivery notes'}
                  </label>
                  <textarea
                    id="rfq-notes"
                    rows={3}
                    {...register('notes')}
                    className="mt-1 block w-full rounded-md border border-hairline bg-canvas px-3 py-2 text-sm text-ink focus:border-healthcare focus:outline-none"
                    placeholder={
                      isFr
                        ? 'Ex : tailles de gants, volume mensuel estimé...'
                        : 'e.g. glove size split, estimated monthly pack volume...'
                    }
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="flex min-h-[44px] w-full items-center justify-center rounded-md bg-healthcare px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-healthcare-dark disabled:opacity-60"
                >
                  {isFr ? 'Générer la demande de devis' : 'Submit Quote Request'}
                </button>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
