'use client';

import { motion } from 'framer-motion';
import { Sparkles, Rocket, Compass } from 'lucide-react';
import { ButtonLink } from '@/components/ui/Button';
import Eyebrow from '@/components/ui/Eyebrow';
import GradientOrbs from '@/components/ui/GradientOrbs';

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (delay: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay, ease: [0.22, 0.8, 0.3, 1] },
  }),
};

export default function Hero() {
  return (
    <section className="relative overflow-hidden px-4 pb-20 pt-16 sm:px-6 sm:pb-28 sm:pt-24">
      <div className="bg-grid absolute inset-0" aria-hidden="true" />
      <GradientOrbs variant="hero" />

      <div className="relative mx-auto flex max-w-4xl flex-col items-center gap-7 text-center">
        <motion.div initial="hidden" animate="visible" custom={0} variants={fadeUp}>
          <Eyebrow icon={Sparkles}>AI Solutions Lab</Eyebrow>
        </motion.div>

        <motion.h1
          initial="hidden"
          animate="visible"
          custom={0.08}
          variants={fadeUp}
          className="text-balance font-heading text-[clamp(2.4rem,7vw,5rem)] font-semibold leading-[1.04] tracking-tight text-ink"
        >
          AI that ships real{' '}
          <span className="text-accent-violet">results</span>, not just demos.
        </motion.h1>

        <motion.p
          initial="hidden"
          animate="visible"
          custom={0.16}
          variants={fadeUp}
          className="max-w-xl text-balance font-body text-base leading-relaxed text-ink-muted sm:text-lg"
        >
          eighty4labs designs and ships production-grade AI agents, automation, and products for teams
          who need them working — not just working in a demo.
        </motion.p>

        <motion.div
          initial="hidden"
          animate="visible"
          custom={0.24}
          variants={fadeUp}
          className="flex flex-col gap-3 pt-2 sm:flex-row"
        >
          <ButtonLink href="/contact" icon={Rocket}>
            Get Started
          </ButtonLink>
          <ButtonLink href="/solutions" variant="secondary" icon={Compass}>
            Explore Solutions
          </ButtonLink>
        </motion.div>

        <motion.div
          initial="hidden"
          animate="visible"
          custom={0.32}
          variants={fadeUp}
          className="mt-4 flex items-center gap-2 rounded-full border border-border bg-surface/50 px-4 py-2"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent-cyan opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-accent-cyan" />
          </span>
          <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted">
            Powered by AI
          </span>
        </motion.div>
      </div>
    </section>
  );
}
