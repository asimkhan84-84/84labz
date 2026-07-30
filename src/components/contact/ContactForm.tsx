'use client';

import { FormEvent, useRef, useState } from 'react';
import Link from 'next/link';
import { CheckCircle2, Send } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import {
  CONTACT_INTERESTS,
  submitContact,
  type ContactPayload,
} from '@/lib/contact';

type FieldErrors = Partial<Record<'fullName' | 'email' | 'interest' | 'message' | 'consent', string>>;
type FormStatus = 'idle' | 'loading' | 'success' | 'unconfigured' | 'error';

const EMPTY_FORM: ContactPayload = {
  fullName: '',
  email: '',
  company: '',
  role: '',
  interest: '',
  message: '',
  consent: false,
};

const inputClass =
  'mt-2 min-h-12 w-full rounded-xl border border-border bg-canvas px-4 text-sm text-ink outline-none transition-[border-color,box-shadow] duration-300 placeholder:text-ink-faint focus:border-accent/65 focus:ring-4 focus:ring-accent/[0.08]';

function validate(values: ContactPayload): FieldErrors {
  const errors: FieldErrors = {};
  if (!values.fullName.trim()) errors.fullName = 'Please enter your name.';
  if (!values.email.trim()) errors.email = 'Please enter your email address.';
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email))
    errors.email = 'Enter a valid email address.';
  if (!values.interest) errors.interest = 'Please select an area of interest.';
  if (!values.message.trim()) errors.message = 'Please enter your message.';
  if (!values.consent) errors.consent = 'Please confirm that we may respond to your inquiry.';
  return errors;
}

export default function ContactForm() {
  const [values, setValues] = useState<ContactPayload>(EMPTY_FORM);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<FormStatus>('idle');
  const formRef = useRef<HTMLFormElement>(null);

  const update = (field: keyof ContactPayload, value: string | boolean) => {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
    if (status !== 'idle') setStatus('idle');
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === 'loading') return;

    const nextErrors = validate(values);
    if (Object.keys(nextErrors).length) {
      setErrors(nextErrors);
      setStatus('idle');
      const firstInvalid = Object.keys(nextErrors)[0];
      requestAnimationFrame(() => {
        formRef.current
          ?.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)
          ?.focus();
      });
      return;
    }

    setStatus('loading');
    const result = await submitContact(values);
    setStatus(result.status === 'delivered' ? 'success' : result.status);
    if (result.status === 'delivered') setValues(EMPTY_FORM);
  };

  if (status === 'success') {
    return (
      <div
        className="flex min-h-[520px] flex-col items-start justify-center rounded-[24px] border border-border bg-surface-elevated p-7 sm:p-10"
        role="status"
      >
        <CheckCircle2 size={30} className="text-success" />
        <h2 className="section-title mt-7 !text-3xl">Thank you for reaching out</h2>
        <p className="mt-5 max-w-lg text-sm leading-7 text-ink-muted">
          Your message has been received. We appreciate your interest in Eighty4Labs and will
          review your inquiry carefully.
        </p>
        <Button
          type="button"
          className="mt-8"
          onClick={() => setStatus('idle')}
          icon={null}
        >
          Send Another Message
        </Button>
      </div>
    );
  }

  return (
    <form
      ref={formRef}
      onSubmit={handleSubmit}
      noValidate
      className="rounded-[24px] border border-border bg-surface-elevated p-6 sm:p-8 lg:p-10"
    >
      <div className="grid gap-6 sm:grid-cols-2">
        <Field
          id="fullName"
          label="Full Name"
          required
          error={errors.fullName}
        >
          <input
            id="fullName"
            name="fullName"
            type="text"
            required
            autoComplete="name"
            value={values.fullName}
            onChange={(event) => update('fullName', event.target.value)}
            placeholder="Your name"
            aria-invalid={Boolean(errors.fullName)}
            aria-describedby={errors.fullName ? 'fullName-error' : undefined}
            className={inputClass}
          />
        </Field>

        <Field id="email" label="Work Email" required error={errors.email}>
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            value={values.email}
            onChange={(event) => update('email', event.target.value)}
            placeholder="name@company.com"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'email-error' : undefined}
            className={inputClass}
          />
        </Field>

        <Field id="company" label="Company or Organization">
          <input
            id="company"
            name="company"
            type="text"
            autoComplete="organization"
            value={values.company}
            onChange={(event) => update('company', event.target.value)}
            placeholder="Organization name"
            className={inputClass}
          />
        </Field>

        <Field id="role" label="Role">
          <input
            id="role"
            name="role"
            type="text"
            autoComplete="organization-title"
            value={values.role}
            onChange={(event) => update('role', event.target.value)}
            placeholder="Your role"
            className={inputClass}
          />
        </Field>
      </div>

      <div className="mt-6">
        <Field id="interest" label="Area of Interest" required error={errors.interest}>
          <select
            id="interest"
            name="interest"
            required
            value={values.interest}
            onChange={(event) => update('interest', event.target.value)}
            aria-invalid={Boolean(errors.interest)}
            aria-describedby={errors.interest ? 'interest-error' : undefined}
            className={`${inputClass} appearance-none`}
          >
            <option value="">Select an area</option>
            {CONTACT_INTERESTS.map((interest) => (
              <option key={interest} value={interest}>
                {interest}
              </option>
            ))}
          </select>
        </Field>
      </div>

      <div className="mt-6">
        <Field id="message" label="Message" required error={errors.message}>
          <textarea
            id="message"
            name="message"
            required
            value={values.message}
            onChange={(event) => update('message', event.target.value)}
            placeholder="Tell us what you would like to discuss."
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? 'message-error' : undefined}
            className={`${inputClass} min-h-40 resize-y py-4`}
          />
        </Field>
      </div>

      <div className="mt-6">
        <label className="flex cursor-pointer items-start gap-3 text-sm leading-6 text-ink-muted">
          <input
            name="consent"
            type="checkbox"
            required
            checked={values.consent}
            onChange={(event) => update('consent', event.target.checked)}
            aria-invalid={Boolean(errors.consent)}
            aria-describedby={errors.consent ? 'consent-error' : undefined}
            className="mt-1 h-5 w-5 shrink-0 rounded border-border bg-white accent-accent focus-ring"
          />
          I agree that Eighty4Labs may use the information provided to respond to this inquiry.
        </label>
        {errors.consent ? (
          <p id="consent-error" role="alert" className="mt-2 text-xs text-error">
            {errors.consent}
          </p>
        ) : null}
      </div>

      <p className="mt-6 text-xs leading-5 text-ink-faint">
        Your information will only be used to respond to your inquiry. Read our{' '}
        <Link href="/privacy" className="text-ink underline decoration-border underline-offset-4 hover:text-accent">
          Privacy Policy
        </Link>
        .
      </p>

      <div aria-live="polite" className="mt-5">
        {status === 'unconfigured' ? (
          <p className="rounded-xl border border-accent/25 bg-accent/[0.05] px-4 py-3 text-sm leading-6 text-ink-muted">
            The form is ready for backend integration, but message delivery has not yet been
            configured.
          </p>
        ) : null}
        {status === 'error' ? (
          <p className="rounded-xl border border-error/35 bg-error/[0.06] px-4 py-3 text-sm text-error">
            We could not process your inquiry. Please try again.
          </p>
        ) : null}
      </div>

      <Button
        type="submit"
        disabled={status === 'loading'}
        className="mt-7 w-full sm:w-auto"
        icon={Send}
      >
        {status === 'loading' ? 'Sending…' : 'Send Message'}
      </Button>
    </form>
  );
}

function Field({
  id,
  label,
  required = false,
  error,
  children,
}: {
  id: string;
  label: string;
  required?: boolean;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="text-sm font-medium text-ink">
        {label}
        {required ? <span className="ml-1 text-accent" aria-hidden="true">*</span> : null}
      </label>
      {children}
      {error ? (
        <p id={`${id}-error`} role="alert" className="mt-2 text-xs text-error">
          {error}
        </p>
      ) : null}
    </div>
  );
}
