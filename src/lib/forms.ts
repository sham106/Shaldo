import { SITE_CONFIG } from '@/src/data/site';

export interface FormSubmissionPayload {
  formType: 'contact' | 'consultation' | 'quote' | 'tender';
  division: 'healthcare' | 'corporate' | 'general';
  name: string;
  email: string;
  phone?: string;
  organization?: string;
  subject: string;
  message: string;
  metadata?: Record<string, string | number | boolean | undefined>;
}

export interface FormSubmissionResult {
  ok: boolean;
  referenceId: string;
  mailtoUrl: string;
}

export function buildMailtoUrl(subject: string, body: string): string {
  return `mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

/**
 * Future API integration point.
 * Currently validates client-side and returns prefilled mailto link
 * without transmitting data to a backend server.
 */
export async function submitForm(
  payload: FormSubmissionPayload
): Promise<FormSubmissionResult> {
  const referenceId = `SH-${Date.now().toString(36).toUpperCase()}`;

  const bodyLines = [
    `Reference: ${referenceId}`,
    `Division: ${payload.division}`,
    `Name: ${payload.name}`,
    `Email: ${payload.email}`,
    payload.phone ? `Phone: ${payload.phone}` : null,
    payload.organization ? `Organization: ${payload.organization}` : null,
    '',
    payload.message,
  ].filter((line): line is string => line !== null);

  const formattedBody = bodyLines.join('\n');

  return {
    ok: true,
    referenceId,
    mailtoUrl: buildMailtoUrl(payload.subject, formattedBody),
  };
}
