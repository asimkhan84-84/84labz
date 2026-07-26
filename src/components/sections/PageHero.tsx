import { type LucideIcon } from 'lucide-react';
import Eyebrow from '@/components/ui/Eyebrow';
import GradientOrbs from '@/components/ui/GradientOrbs';
import Reveal from '@/components/ui/Reveal';

export default function PageHero({
  eyebrow,
  eyebrowIcon,
  title,
  description,
}: {
  eyebrow: string;
  eyebrowIcon?: LucideIcon;
  title: React.ReactNode;
  description?: React.ReactNode;
}) {
  return (
    <section className="relative overflow-hidden px-4 pb-16 pt-16 sm:px-6 sm:pb-20 sm:pt-24">
      <div className="bg-grid absolute inset-0" aria-hidden="true" />
      <GradientOrbs variant="subtle" />

      <div className="relative mx-auto flex max-w-3xl flex-col items-center gap-6 text-center">
        <Reveal>
          <Eyebrow icon={eyebrowIcon}>{eyebrow}</Eyebrow>
        </Reveal>
        <Reveal delay={0.08}>
          <h1 className="text-balance font-heading text-[clamp(2.1rem,5.5vw,3.75rem)] font-semibold leading-[1.08] tracking-tight text-ink">
            {title}
          </h1>
        </Reveal>
        {description ? (
          <Reveal delay={0.16}>
            <p className="max-w-xl text-balance font-body text-base leading-relaxed text-ink-muted sm:text-lg">
              {description}
            </p>
          </Reveal>
        ) : null}
      </div>
    </section>
  );
}
