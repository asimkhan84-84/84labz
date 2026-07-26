'use client';

import { motion } from 'framer-motion';
import { type ReactNode } from 'react';

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  as?: 'div' | 'li';
}

export default function Reveal({
  children,
  className = '',
  delay = 0,
  y = 20,
  as = 'div',
}: RevealProps) {
  const Component = motion[as];

  return (
    <Component
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.5, delay, ease: [0.22, 0.8, 0.3, 1] }}
      className={className}
    >
      {children}
    </Component>
  );
}
