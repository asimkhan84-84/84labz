import { Award } from 'lucide-react';
import SectionHeading from '@/components/ui/SectionHeading';
import Reveal from '@/components/ui/Reveal';
import { getIcon } from '@/lib/icons';
import { WHY_84LABZ } from '@/lib/content';

export default function WhyUs() {
  return (
    <section className="px-4 py-20 sm:px-6 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Why eighty4labs"
          eyebrowIcon={Award}
          title="Built for teams who need it to work"
          description="Plenty of shops can talk about AI. Fewer can ship it into a system your team relies on every day."
          className="mb-14"
        />

        <div className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
          {WHY_84LABZ.map((item, i) => {
            const Icon = getIcon(item.icon);
            return (
              <Reveal key={item.title} delay={i * 0.08} className="bg-surface/80 p-7">
                <Icon size={22} className="mb-4 text-accent-violet" strokeWidth={1.75} />
                <h3 className="mb-2 font-heading text-base font-semibold tracking-tight text-ink">
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed text-ink-muted">{item.description}</p>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
