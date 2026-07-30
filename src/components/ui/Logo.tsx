import Link from 'next/link';
import Image from 'next/image';

export default function Logo({
  className = '',
  variant = 'primary',
}: {
  className?: string;
  variant?: 'primary' | 'white' | 'navy';
}) {
  return (
    <Link
      href="/"
      aria-label="Eighty4Labs home"
      className={`inline-flex items-center gap-3 font-heading text-[19px] font-bold tracking-[-0.045em] text-ink focus-ring ${className}`}
    >
      <Image
        src={
          variant === 'white'
            ? '/logo-symbol-white.svg'
            : variant === 'navy'
              ? '/logo-symbol-navy.svg'
              : '/logo-symbol-primary.svg'
        }
        alt=""
        width={40}
        height={40}
        priority
        className="h-9 w-9 object-contain"
      />
      <span>
        Eighty4<span className="font-medium tracking-[-0.03em]">Labs</span>
      </span>
    </Link>
  );
}
