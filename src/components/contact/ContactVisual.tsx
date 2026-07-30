'use client';

import { motion } from 'framer-motion';
import { CircleUserRound, Network } from 'lucide-react';

export default function ContactVisual() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
      className="relative mx-auto aspect-[1.5/1] w-full max-w-[520px] overflow-hidden rounded-[28px] border border-border bg-surface"
      aria-hidden="true"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(38,166,154,0.11),transparent_45%)]" />
      <div className="absolute left-[18%] top-1/2 h-[58%] w-[32%] -translate-y-1/2 rounded-full border border-dashed border-border-strong" />
      <div className="absolute right-[18%] top-1/2 h-[58%] w-[32%] -translate-y-1/2 rounded-full border border-dashed border-border-strong" />
      <div className="absolute left-[23%] right-[23%] top-1/2 h-px bg-gradient-to-r from-transparent via-accent-secondary/55 to-transparent" />

      {[22, 38, 62, 78].map((left, index) => (
        <motion.span
          key={left}
          animate={{ y: [0, index % 2 ? 3 : -3, 0] }}
          transition={{ duration: 6 + index, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-canvas text-ink-muted"
          style={{ left: `${left}%` }}
        >
          <CircleUserRound size={15} />
        </motion.span>
      ))}

      <motion.div
        animate={{ scale: [1, 1.04, 1] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-accent/35 bg-canvas text-accent"
      >
        <Network size={21} strokeWidth={1.4} />
      </motion.div>
    </motion.div>
  );
}
