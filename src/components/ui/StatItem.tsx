import Reveal from './Reveal';

export default function StatItem({
  value,
  label,
  delay = 0,
}: {
  value: string;
  label: string;
  delay?: number;
}) {
  return (
    <Reveal delay={delay} className="flex flex-col items-center gap-2 text-center sm:items-start sm:text-left">
      <span className="font-heading text-3xl font-semibold tracking-tight text-accent-violet sm:text-4xl">
        {value}
      </span>
      <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted">
        {label}
      </span>
    </Reveal>
  );
}
