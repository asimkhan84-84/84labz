import { Layers } from 'lucide-react';
import SectionHeading from '@/components/ui/SectionHeading';
import FeatureCard from '@/components/ui/FeatureCard';
import { getIcon } from '@/lib/icons';
import { HOME_FEATURES } from '@/lib/content';

export default function Features() {
  return (
    <section className="px-4 py-20 sm:px-6 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="What we do"
          eyebrowIcon={Layers}
          title="Four ways we put AI to work"
          description="Every engagement starts with your workflow, not our tech stack. These are the shapes it usually takes."
          className="mb-14"
        />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {HOME_FEATURES.map((feature, i) => (
            <FeatureCard
              key={feature.title}
              icon={getIcon(feature.icon)}
              title={feature.title}
              description={feature.description}
              delay={i * 0.08}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
