export const CONTACT_INTERESTS = [
  'General Inquiry',
  'Product Vision',
  'Partnership',
  'Research Collaboration',
  'Investment',
  'Career Interest',
  'Media Inquiry',
] as const;

// Confirm these details with the company before launch.
export const CONTACT_DETAILS = {
  email: 'hello@eighty4labs.com',
  location: 'United States',
  confirmationStatus: 'Pending launch confirmation',
} as const;

export type ContactPayload = {
  fullName: string;
  email: string;
  company: string;
  role: string;
  interest: string;
  message: string;
  consent: boolean;
};

export type SubmissionResult =
  | { status: 'delivered' }
  | { status: 'unconfigured' }
  | { status: 'error' };

export async function submitContact(payload: ContactPayload): Promise<SubmissionResult> {
  const endpoint = process.env.NEXT_PUBLIC_CONTACT_ENDPOINT;

  if (!endpoint) {
    return { status: 'unconfigured' };
  }

  try {
    // Connect this endpoint to an email service, CRM, database, serverless
    // function, or approved third-party form provider. Keep secrets server-side.
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 12_000);
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      signal: controller.signal,
    }).finally(() => window.clearTimeout(timeout));

    return response.ok ? { status: 'delivered' } : { status: 'error' };
  } catch {
    return { status: 'error' };
  }
}
