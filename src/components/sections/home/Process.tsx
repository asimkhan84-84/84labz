import { GitBranch } from 'lucide-react';
import SectionHeading from '@/components/ui/SectionHeading';
import Reveal from '@/components/ui/Reveal';
import { PROCESS_STEPS } from '@/lib/content';

export default function Process() {
  return (
    <section className="relative px-4 py-20 sm:px-6 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="How it works"
          eyebrowIcon={GitBranch}
          title="Three steps, no theatre"
          description="No lengthy discovery decks. A working prototype in your hands inside two weeks."
          className="mb-16"
        />

        <div className="relative grid grid-cols-1 gap-10 sm:grid-cols-3 sm:gap-6">
          <div
            className="pointer-events-none absolute left-0 right-0 top-6 hidden h-px bg-gradient-to-r from-transparent via-border-hover to-transparent sm:block"
            aria-hidden="true"
          />

          {PROCESS_STEPS.map((step, i) => (
            <Reveal key={step.number} delay={i * 0.12} className="relative flex flex-col gap-4">
              <div className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full border border-border-hover bg-surface font-mono text-sm text-accent-cyan shadow-glow">
                {step.number}
              </div>
              <h3 className="font-heading text-xl font-semibold tracking-tight text-ink">
                {step.title}
              </h3>
              <p className="max-w-[34ch] text-sm leading-relaxed text-ink-muted">
                {step.description}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
