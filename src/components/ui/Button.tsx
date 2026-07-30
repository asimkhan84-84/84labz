'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { type LucideIcon, ArrowRight } from 'lucide-react';
import { type ButtonHTMLAttributes, type AnchorHTMLAttributes } from 'react';

type Variant = 'primary' | 'secondary' | 'ghost';

interface BaseProps {
  variant?: Variant;
  icon?: LucideIcon | null;
  className?: string;
  children: React.ReactNode;
}

const base =
  'group relative inline-flex min-h-12 items-center justify-center gap-2 overflow-hidden whitespace-nowrap rounded-xl px-6 py-3 font-body text-sm font-semibold transition-[background-color,border-color,color,box-shadow,transform] duration-300 ease-premium focus-ring disabled:pointer-events-none disabled:opacity-50';

const variants: Record<Variant, string> = {
  primary:
    'bg-accent text-white shadow-[0_10px_28px_-18px_rgba(53,106,230,0.65)] hover:-translate-y-px hover:bg-accent-hover hover:shadow-[0_14px_34px_-20px_rgba(53,106,230,0.75)] active:translate-y-0',
  secondary:
    'border border-border-strong bg-white text-ink hover:-translate-y-px hover:border-accent/35 hover:bg-surface-soft active:translate-y-0',
  ghost: 'text-ink hover:bg-surface-soft hover:text-accent',
};

function Content({
  children,
  icon: Icon = ArrowRight,
}: {
  children: React.ReactNode;
  icon?: LucideIcon | null;
}) {
  return (
    <>
      <span>{children}</span>
      {Icon ? (
        <Icon
          size={16}
          strokeWidth={1.8}
          className="transition-transform duration-300 ease-premium group-hover:translate-x-0.5"
        />
      ) : null}
    </>
  );
}

interface ButtonLinkProps
  extends BaseProps,
    Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'className' | 'children'> {
  href: string;
}

export function ButtonLink({
  href,
  variant = 'primary',
  icon = ArrowRight,
  className = '',
  children,
  ...rest
}: ButtonLinkProps) {
  const isExternal = href.startsWith('http') || href.startsWith('mailto:');
  const classes = `${base} ${variants[variant]} ${className}`;

  if (isExternal) {
    return (
      <a href={href} className={classes} {...rest}>
        <Content icon={icon}>{children}</Content>
      </a>
    );
  }

  return (
    <Link href={href} className={classes} {...rest}>
      <Content icon={icon}>{children}</Content>
    </Link>
  );
}

type ConflictingHandlers =
  | 'onDrag'
  | 'onDragStart'
  | 'onDragEnd'
  | 'onDragEnter'
  | 'onDragExit'
  | 'onDragLeave'
  | 'onDragOver'
  | 'onDrop'
  | 'onAnimationStart'
  | 'onAnimationEnd'
  | 'onAnimationIteration';

interface ButtonProps
  extends BaseProps,
    Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'className' | 'children' | ConflictingHandlers> {}

export function Button({
  variant = 'primary',
  icon = ArrowRight,
  className = '',
  children,
  ...rest
}: ButtonProps) {
  return (
    <motion.button
      whileTap={{ scale: 0.98 }}
      className={`${base} ${variants[variant]} ${className}`}
      {...rest}
    >
      <Content icon={icon}>{children}</Content>
    </motion.button>
  );
}
