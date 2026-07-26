import { type LucideIcon } from 'lucide-react';

export default function Eyebrow({
  children,
  icon: Icon,
  className = '',
}: {
  children: React.ReactNode;
  icon?: LucideIcon;
  className?: string;
}) {
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border border-border bg-surface/70 px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.2em] text-ink-muted ${className}`}
    >
      {Icon ? <Icon size={12} className="text-accent-cyan" /> : null}
      {children}
    </span>
  );
}
