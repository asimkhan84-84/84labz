import type { Metadata } from 'next';
import { Boxes } from 'lucide-react';
import PageHero from '@/components/sections/PageHero';
import SolutionBlock from '@/components/sections/solutions/SolutionBlock';
import TechStrip from '@/components/sections/solutions/TechStrip';
import CTABand from '@/components/sections/CTABand';
import { getIcon } from '@/lib/icons';
import { SOLUTIONS } from '@/lib/content';

export const metadata: Metadata = {
  title: 'Solutions — eighty4labs',
  description:
    'AI agents, workflow automation, custom LLM integrations, AI-powered products, and data & analytics — built by eighty4labs for production.',
};

export default function SolutionsPage() {
  return (
    <>
      <PageHero
        eyebrow="Solutions"
        eyebrowIcon={Boxes}
        title="Five ways we put AI to work"
        description="Every business is different, but the shape of the problem usually isn't. Here's where AI earns its keep."
      />

      <div className="divide-y divide-border">
        {SOLUTIONS.map((solution, i) => (
          <SolutionBlock
            key={solution.id}
            id={solution.id}
            icon={getIcon(solution.icon)}
            title={solution.title}
            description={solution.description}
            features={solution.features}
            index={i}
          />
        ))}
      </div>

      <TechStrip />
      <CTABand
        title="Not sure which solution fits?"
        description="Send us a quick note on what you're trying to solve — we'll tell you honestly which of these is the right starting point."
        primaryLabel="Talk to us"
      />
    </>
  );
}
