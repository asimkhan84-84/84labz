import type { Metadata } from 'next';
import { Building2 } from 'lucide-react';
import PageHero from '@/components/sections/PageHero';
import OurStory from '@/components/sections/about/OurStory';
import Values from '@/components/sections/about/Values';
import Approach from '@/components/sections/about/Approach';
import StatsRow from '@/components/sections/StatsRow';
import CTABand from '@/components/sections/CTABand';
import { ABOUT_STATS } from '@/lib/content';

export const metadata: Metadata = {
  title: 'About — 84labz',
  description:
    'A lab that ships real AI products, not hype. Learn about the team, values, and approach behind 84labz.',
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About 84labz"
        eyebrowIcon={Building2}
        title="Our mission is simple: make AI actually work for you"
        description="We exist to close the gap between what AI can do and what actually ships. No hype, no vaporware — systems your team can rely on."
      />

      <OurStory />
      <Values />
      <Approach />
      <StatsRow stats={ABOUT_STATS} />
      <CTABand
        title="Want to work with us?"
        description="We're a small team that takes on a limited number of engagements at a time — reach out to see if we're a fit."
      />
    </>
  );
}
