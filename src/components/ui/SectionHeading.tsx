import { type LucideIcon } from 'lucide-react';
import Eyebrow from './Eyebrow';
import Reveal from './Reveal';

export default function SectionHeading({
  eyebrow,
  eyebrowIcon,
  title,
  description,
  align = 'center',
  className = '',
}: {
  eyebrow: string;
  eyebrowIcon?: LucideIcon;
  title: React.ReactNode;
  description?: React.ReactNode;
  align?: 'center' | 'left';
  className?: string;
}) {
  const alignClasses = align === 'center' ? 'text-center items-center mx-auto' : 'text-left items-start';

  return (
    <div className={`flex flex-col gap-5 ${alignClasses} ${className}`}>
      <Reveal>
        <Eyebrow icon={eyebrowIcon}>{eyebrow}</Eyebrow>
      </Reveal>
      <Reveal delay={0.08}>
        <h2
          className={`font-heading text-[clamp(1.9rem,4.2vw,3rem)] font-semibold leading-[1.1] tracking-tight text-ink ${
            align === 'center' ? 'mx-auto max-w-2xl' : 'max-w-2xl'
          }`}
        >
          {title}
        </h2>
      </Reveal>
      {description ? (
        <Reveal delay={0.16}>
          <p
            className={`max-w-xl text-balance font-body text-base leading-relaxed text-ink-muted sm:text-lg ${
              align === 'center' ? 'mx-auto' : ''
            }`}
          >
            {description}
          </p>
        </Reveal>
      ) : null}
    </div>
  );
}
