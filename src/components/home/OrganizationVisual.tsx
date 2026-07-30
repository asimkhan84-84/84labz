'use client';

import { motion } from 'framer-motion';
import { BriefcaseBusiness, BrainCircuit, CircleUserRound, UsersRound } from 'lucide-react';

const departments = [
  { label: 'Business Analysis', active: true, position: 'left-[4%] top-[12%]' },
  { label: 'Product', active: false, position: 'right-[3%] top-[10%]' },
  { label: 'Engineering', active: false, position: 'left-[2%] bottom-[13%]' },
  { label: 'Operations', active: false, position: 'right-[4%] bottom-[11%]' },
];

export default function OrganizationVisual() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.97 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.9, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
      className="relative mx-auto aspect-[1/1.04] w-full max-w-[560px] overflow-hidden rounded-[28px] border border-border bg-surface p-4 sm:p-6"
      aria-hidden="true"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(53,106,230,0.12),transparent_48%)]" />
      <div className="absolute left-1/2 top-1/2 h-[62%] w-[62%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-border" />
      <div className="absolute left-1/2 top-1/2 h-[86%] w-[86%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-border-strong" />

      <div className="absolute left-1/2 top-[16%] h-[68%] w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-accent/25 to-transparent" />
      <div className="absolute left-[16%] top-1/2 h-px w-[68%] -translate-y-1/2 bg-gradient-to-r from-transparent via-accent-secondary/40 to-transparent" />
      <div className="absolute left-[23%] top-[23%] h-[54%] w-px rotate-45 bg-gradient-to-b from-transparent via-border-strong to-transparent" />
      <div className="absolute right-[23%] top-[23%] h-[54%] w-px -rotate-45 bg-gradient-to-b from-transparent via-border-strong to-transparent" />

      <motion.div
        animate={{ scale: [1, 1.025, 1] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute left-1/2 top-1/2 z-20 flex h-32 w-32 -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full border border-accent/45 bg-white shadow-[0_18px_55px_-30px_rgba(53,106,230,0.45)] sm:h-40 sm:w-40"
      >
        <BrainCircuit className="text-accent" size={26} strokeWidth={1.45} />
        <span className="mt-3 text-center font-heading text-xs font-semibold leading-4 text-ink sm:text-sm">
          AI Employee
          <br />
          Engine
        </span>
      </motion.div>

      <motion.div
        animate={{ y: [0, -4, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute left-1/2 top-[4%] z-20 flex -translate-x-1/2 items-center gap-2 rounded-xl border border-border bg-surface-elevated px-3 py-2"
      >
        <UsersRound size={15} className="text-ink-muted" />
        <span className="text-[10px] font-medium uppercase tracking-[0.14em] text-ink-muted">
          Human professionals
        </span>
      </motion.div>

      {departments.map((department, index) => (
        <motion.div
          key={department.label}
          animate={{ y: [0, index % 2 ? 3 : -3, 0] }}
          transition={{ duration: 6 + index, repeat: Infinity, ease: 'easeInOut' }}
          className={`absolute z-20 ${department.position} ${
            department.active ? 'text-ink' : 'text-ink-faint'
          }`}
        >
          <div
            className={`flex max-w-[128px] items-center gap-2 rounded-xl border px-3 py-2.5 ${
              department.active
                ? 'border-accent/35 bg-accent/[0.08]'
                : 'border-border bg-surface-elevated/80'
            }`}
          >
            {department.active ? (
              <BriefcaseBusiness size={15} className="shrink-0 text-accent" />
            ) : (
              <CircleUserRound size={15} className="shrink-0" />
            )}
            <span className="text-[10px] font-medium leading-4 sm:text-[11px]">
              {department.label}
            </span>
          </div>
          {department.active ? (
            <span className="mt-1.5 block text-[9px] uppercase tracking-[0.16em] text-accent">
              Initial focus
            </span>
          ) : null}
        </motion.div>
      ))}

      <div className="absolute bottom-[4%] left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-full border border-border bg-canvas/80 px-3 py-2">
        <span className="h-1.5 w-1.5 rounded-full bg-success" />
        <span className="whitespace-nowrap text-[9px] uppercase tracking-[0.15em] text-ink-faint">
          Human-defined authority
        </span>
      </div>
    </motion.div>
  );
}
