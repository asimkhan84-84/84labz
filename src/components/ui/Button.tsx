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
  'group relative inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm font-medium font-body transition-all duration-200 focus-ring whitespace-nowrap';

const variants: Record<Variant, string> = {
  primary:
    'bg-brand-gradient text-white shadow-glow hover:shadow-glow-cyan hover:scale-[1.02] active:scale-[0.98]',
  secondary:
    'border border-border bg-surface/60 text-ink hover:border-border-hover hover:bg-surface-alt hover:scale-[1.02] active:scale-[0.98]',
  ghost: 'text-ink-muted hover:text-ink',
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
          className="transition-transform duration-200 group-hover:translate-x-0.5"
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
