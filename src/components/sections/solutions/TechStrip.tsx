import { Terminal } from 'lucide-react';
import SectionHeading from '@/components/ui/SectionHeading';
import Reveal from '@/components/ui/Reveal';
import { TECH_STACK } from '@/lib/content';

export default function TechStrip() {
  return (
    <section className="px-4 py-20 sm:px-6 sm:py-28">
      <div className="mx-auto max-w-5xl">
        <SectionHeading
          eyebrow="Under the hood"
          eyebrowIcon={Terminal}
          title="Tools & tech we work with"
          className="mb-12"
        />
        <Reveal className="flex flex-wrap items-center justify-center gap-3">
          {TECH_STACK.map((tech) => (
            <span
              key={tech}
              className="rounded-full border border-border bg-surface/60 px-5 py-2.5 font-mono text-xs uppercase tracking-[0.1em] text-ink-muted transition-colors hover:border-border-hover hover:text-ink"
            >
              {tech}
            </span>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
