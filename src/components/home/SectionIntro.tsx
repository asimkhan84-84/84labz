import Reveal from '@/components/ui/Reveal';

export default function SectionIntro({
  eyebrow,
  title,
  children,
  align = 'left',
  className = '',
}: {
  eyebrow: string;
  title: React.ReactNode;
  children?: React.ReactNode;
  align?: 'left' | 'center';
  className?: string;
}) {
  return (
    <Reveal
      className={`${align === 'center' ? 'mx-auto max-w-[700px] text-center' : 'max-w-[700px]'} ${className}`}
    >
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="section-title mt-6 text-ink">{title}</h2>
      {children ? <div className="body-large mt-7 space-y-5">{children}</div> : null}
    </Reveal>
  );
}
