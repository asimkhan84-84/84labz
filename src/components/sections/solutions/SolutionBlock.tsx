import { CheckCircle2, type LucideIcon } from 'lucide-react';
import Reveal from '@/components/ui/Reveal';

interface SolutionBlockProps {
  id: string;
  icon: LucideIcon;
  title: string;
  description: string;
  features: string[];
  index: number;
}

export default function SolutionBlock({
  id,
  icon: Icon,
  title,
  description,
  features,
  index,
}: SolutionBlockProps) {
  const reversed = index % 2 === 1;

  return (
    <div id={id} className="scroll-mt-28 px-4 py-14 sm:px-6 sm:py-20">
      <div className="mx-auto max-w-6xl">
        <div
          className={`grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16 ${
            reversed ? 'lg:[&>*:first-child]:order-2' : ''
          }`}
        >
          <Reveal className="flex flex-col gap-5">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-accent-violet/25 to-accent-cyan/20 ring-1 ring-inset ring-white/10">
              <Icon size={26} className="text-accent-cyan" strokeWidth={1.6} />
            </div>
            <h2 className="font-heading text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
              {title}
            </h2>
            <p className="max-w-lg text-balance text-base leading-relaxed text-ink-muted">
              {description}
            </p>
            <ul className="mt-2 flex flex-col gap-3">
              {features.map((feature) => (
                <li key={feature} className="flex items-start gap-3 text-sm text-ink">
                  <CheckCircle2 size={17} className="mt-0.5 shrink-0 text-accent-violet" strokeWidth={1.75} />
                  <span className="leading-relaxed">{feature}</span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.1} className="relative">
            <SolutionVisual icon={Icon} index={index} />
          </Reveal>
        </div>
      </div>
    </div>
  );
}

function SolutionVisual({ icon: Icon, index }: { icon: LucideIcon; index: number }) {
  return (
    <div className="relative mx-auto aspect-[4/3] w-full max-w-md overflow-hidden rounded-3xl border border-border bg-surface/60">
      <div className="bg-dots absolute inset-0 opacity-30" aria-hidden="true" />
      <div
        className="absolute h-40 w-40 animate-float rounded-full bg-accent-violet/25 blur-[70px]"
        style={{ top: '15%', left: index % 2 === 0 ? '10%' : '55%' }}
        aria-hidden="true"
      />
      <div
        className="absolute h-40 w-40 animate-float-delayed rounded-full bg-accent-cyan/20 blur-[70px]"
        style={{ bottom: '10%', right: index % 2 === 0 ? '10%' : '55%' }}
        aria-hidden="true"
      />
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="border-gradient flex h-24 w-24 items-center justify-center rounded-2xl border border-border-hover bg-surface-alt/80 shadow-glow">
          <Icon size={40} className="text-ink" strokeWidth={1.25} />
        </div>
      </div>
      <div
        className="absolute inset-0 rounded-3xl"
        style={{
          background:
            'linear-gradient(135deg, rgba(110,86,207,0.08) 0%, transparent 40%, rgba(34,211,238,0.08) 100%)',
        }}
        aria-hidden="true"
      />
    </div>
  );
}
