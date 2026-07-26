import { type LucideIcon } from 'lucide-react';
import Reveal from './Reveal';

export default function FeatureCard({
  icon: Icon,
  title,
  description,
  delay = 0,
  className = '',
}: {
  icon: LucideIcon;
  title: string;
  description: string;
  delay?: number;
  className?: string;
}) {
  return (
    <Reveal delay={delay} className={className}>
      <div className="border-gradient group relative h-full overflow-hidden rounded-2xl border border-border bg-surface/60 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-border-hover hover:bg-surface-alt/80">
        <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-accent-violet/20 to-accent-cyan/20 ring-1 ring-inset ring-white/10">
          <Icon size={20} className="text-accent-cyan" strokeWidth={1.75} />
        </div>
        <h3 className="mb-2 font-heading text-lg font-semibold tracking-tight text-ink">{title}</h3>
        <p className="text-sm leading-relaxed text-ink-muted">{description}</p>
      </div>
    </Reveal>
  );
}
