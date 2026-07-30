'use client';

import { motion } from 'framer-motion';
import { type ReactNode } from 'react';

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  direction?: 'up' | 'left' | 'scale';
  as?: 'div' | 'li';
}

export default function Reveal({
  children,
  className = '',
  delay = 0,
  y = 14,
  direction = 'up',
  as = 'div',
}: RevealProps) {
  const Component = motion[as];
  const initial =
    direction === 'left'
      ? { opacity: 0, x: 16 }
      : direction === 'scale'
        ? { opacity: 0, scale: 0.985 }
        : { opacity: 0, y };
  const visible =
    direction === 'left'
      ? { opacity: 1, x: 0 }
      : direction === 'scale'
        ? { opacity: 1, scale: 1 }
        : { opacity: 1, y: 0 };

  return (
    <Component
      initial={initial}
      whileInView={visible}
      viewport={{ once: true, margin: '-48px' }}
      transition={{ duration: 0.75, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </Component>
  );
}
