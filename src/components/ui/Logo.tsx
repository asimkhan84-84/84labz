import Link from 'next/link';

export default function Logo({ className = '' }: { className?: string }) {
  return (
    <Link
      href="/"
      className={`group inline-flex items-center gap-2.5 font-heading text-lg font-semibold tracking-tight text-ink focus-ring ${className}`}
    >
      <span className="relative flex h-7 w-7 items-center justify-center rounded-lg bg-brand-gradient shadow-glow">
        <span className="absolute inset-0 rounded-lg bg-brand-gradient opacity-0 blur-md transition-opacity duration-300 group-hover:opacity-70" />
        <span className="relative font-mono text-[11px] font-semibold text-white">84</span>
      </span>
      <span>
        eighty4labs
      </span>
    </Link>
  );
}
