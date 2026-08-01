'use client';

import Image from 'next/image';
import { motion, useReducedMotion } from 'framer-motion';

type HeroImageVariant = 'home' | 'platform' | 'about' | 'contact';

const imageDetails: Record<HeroImageVariant, { alt: string; focalPoint: string }> = {
  home: {
    alt: 'A diverse technology team collaborating in a modern workspace',
    focalPoint: 'center center',
  },
  platform: {
    alt: 'Enterprise teams working together with intelligent technology',
    focalPoint: 'center center',
  },
  about: {
    alt: 'Professionals developing ideas together in a contemporary design studio',
    focalPoint: 'center center',
  },
  contact: {
    alt: 'Business leaders having a collaborative conversation in a bright office',
    focalPoint: 'center center',
  },
};

export default function HeroImage({ variant }: { variant: HeroImageVariant }) {
  const reduceMotion = useReducedMotion();
  const { alt, focalPoint } = imageDetails[variant];

  return (
    <motion.figure
      initial={reduceMotion ? false : { opacity: 0, y: 16, scale: 0.985 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.9, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
      className="relative mx-auto aspect-[5/6] w-full min-w-0 max-w-[590px] overflow-hidden rounded-[28px] bg-surface shadow-[0_32px_90px_-48px_rgba(20,55,100,0.42)] sm:aspect-[16/10] lg:rounded-[32px]"
    >
      <picture className="absolute inset-0">
        <source
          media="(max-width: 767px)"
          srcSet={`/images/heroes/${variant}-mobile.webp`}
          type="image/webp"
        />
        <Image
          src={`/images/heroes/${variant}-desktop.webp`}
          alt={alt}
          fill
          priority
          sizes="(max-width: 767px) calc(100vw - 40px), (max-width: 1023px) 590px, 41vw"
          className="object-cover"
          style={{ objectPosition: focalPoint }}
        />
      </picture>
      <div
        className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-white/35"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-[#14213d]/10 to-transparent"
        aria-hidden="true"
      />
    </motion.figure>
  );
}
