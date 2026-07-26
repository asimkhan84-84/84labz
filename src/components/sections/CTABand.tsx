import { ButtonLink } from '@/components/ui/Button';
import GradientOrbs from '@/components/ui/GradientOrbs';
import Reveal from '@/components/ui/Reveal';

export default function CTABand({
  title = 'Ready to build with AI?',
  description = "Tell us what you're trying to solve. We'll tell you honestly whether AI is the right tool — and how fast we can ship it.",
  primaryLabel = 'Start a project',
  primaryHref = '/contact',
  secondaryLabel,
  secondaryHref,
}: {
  title?: string;
  description?: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
}) {
  return (
    <section className="px-4 py-20 sm:px-6 sm:py-28">
      <div className="relative mx-auto max-w-5xl overflow-hidden rounded-3xl border border-border bg-surface/60 px-6 py-16 text-center sm:px-16 sm:py-20">
        <GradientOrbs variant="cta" />
        <div className="bg-dots pointer-events-none absolute inset-0 opacity-[0.35]" aria-hidden="true" />
        <div className="relative flex flex-col items-center gap-6">
          <Reveal>
            <h2 className="text-balance font-heading text-[clamp(1.8rem,4vw,2.75rem)] font-semibold leading-tight tracking-tight text-ink">
              {title}
            </h2>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="max-w-lg text-balance font-body text-base leading-relaxed text-ink-muted sm:text-lg">
              {description}
            </p>
          </Reveal>
          <Reveal delay={0.16} className="mt-2 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href={primaryHref}>{primaryLabel}</ButtonLink>
            {secondaryLabel && secondaryHref ? (
              <ButtonLink href={secondaryHref} variant="secondary" icon={null}>
                {secondaryLabel}
              </ButtonLink>
            ) : null}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
