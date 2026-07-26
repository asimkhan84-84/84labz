'use client';

import { useState, type FormEvent } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, Loader2, Send } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import Reveal from '@/components/ui/Reveal';

type Status = 'idle' | 'submitting' | 'success' | 'error';

const FIELD_CLASSES =
  'w-full rounded-xl border border-border bg-surface/70 px-4 py-3 font-body text-sm text-ink placeholder:text-ink-faint transition-colors focus:border-accent-cyan/60 focus-ring';

export default function ContactForm() {
  const [status, setStatus] = useState<Status>('idle');

  // NOTE: This form is wired for static hosting. Replace `action` below with
  // your Formspree endpoint (e.g. https://formspree.io/f/your-id) to receive
  // submissions with no backend of your own, or swap this handler for a
  // fetch() call to any API you control.
  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus('submitting');

    await new Promise((resolve) => setTimeout(resolve, 900));
    setStatus('success');
  }

  if (status === 'success') {
    return (
      <div className="flex h-full min-h-[420px] flex-col items-center justify-center gap-4 rounded-2xl border border-border bg-surface/60 p-10 text-center">
        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-accent-cyan/15">
          <CheckCircle2 size={28} className="text-accent-cyan" strokeWidth={1.75} />
        </div>
        <h3 className="font-heading text-xl font-semibold tracking-tight text-ink">
          Message sent
        </h3>
        <p className="max-w-xs text-sm leading-relaxed text-ink-muted">
          Thanks for reaching out. We typically respond within one business day.
        </p>
        <button
          type="button"
          onClick={() => setStatus('idle')}
          className="font-mono text-xs uppercase tracking-[0.14em] text-accent-cyan transition-colors hover:text-ink focus-ring"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <Reveal className="rounded-2xl border border-border bg-surface/60 p-6 sm:p-8">
      <form onSubmit={handleSubmit} className="flex flex-col gap-5" noValidate>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div className="flex flex-col gap-2">
            <label htmlFor="name" className="font-mono text-xs uppercase tracking-[0.1em] text-ink-muted">
              Name
            </label>
            <input
              id="name"
              name="name"
              type="text"
              required
              placeholder="Jordan Lee"
              className={FIELD_CLASSES}
            />
          </div>
          <div className="flex flex-col gap-2">
            <label htmlFor="email" className="font-mono text-xs uppercase tracking-[0.1em] text-ink-muted">
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              placeholder="jordan@company.com"
              className={FIELD_CLASSES}
            />
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="company" className="font-mono text-xs uppercase tracking-[0.1em] text-ink-muted">
            Company <span className="normal-case text-ink-faint">(optional)</span>
          </label>
          <input
            id="company"
            name="company"
            type="text"
            placeholder="Acme Inc."
            className={FIELD_CLASSES}
          />
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="message" className="font-mono text-xs uppercase tracking-[0.1em] text-ink-muted">
            Message
          </label>
          <textarea
            id="message"
            name="message"
            required
            rows={5}
            placeholder="Tell us what you're trying to solve..."
            className={`${FIELD_CLASSES} resize-none`}
          />
        </div>

        <Button
          type="submit"
          disabled={status === 'submitting'}
          icon={status === 'submitting' ? null : Send}
          className="mt-2 w-full sm:w-fit"
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={status}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.15 }}
              className="inline-flex items-center gap-2"
            >
              {status === 'submitting' ? (
                <>
                  <Loader2 size={15} className="animate-spin" />
                  Sending...
                </>
              ) : (
                'Send message'
              )}
            </motion.span>
          </AnimatePresence>
        </Button>
      </form>
    </Reveal>
  );
}
