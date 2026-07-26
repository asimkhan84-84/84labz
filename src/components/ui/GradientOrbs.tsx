export default function GradientOrbs({ variant = 'hero' }: { variant?: 'hero' | 'cta' | 'subtle' }) {
  if (variant === 'subtle') {
    return (
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute left-1/2 top-0 h-[400px] w-[600px] -translate-x-1/2 rounded-full bg-accent-violet/10 blur-[120px]" />
      </div>
    );
  }

  if (variant === 'cta') {
    return (
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute left-1/4 top-1/2 h-[300px] w-[300px] -translate-y-1/2 animate-float rounded-full bg-accent-violet/25 blur-[100px]" />
        <div className="absolute right-1/4 top-1/2 h-[280px] w-[280px] -translate-y-1/2 animate-float-delayed rounded-full bg-accent-cyan/20 blur-[100px]" />
      </div>
    );
  }

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <div className="absolute -left-24 -top-32 h-[420px] w-[420px] animate-float rounded-full bg-accent-violet/30 blur-[110px] sm:h-[520px] sm:w-[520px]" />
      <div className="absolute -right-24 top-10 h-[380px] w-[380px] animate-float-delayed rounded-full bg-accent-cyan/25 blur-[110px] sm:h-[460px] sm:w-[460px]" />
      <div className="absolute bottom-0 left-1/3 h-[300px] w-[300px] rounded-full bg-accent-violet/10 blur-[100px]" />
    </div>
  );
}
