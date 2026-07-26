import { Heart } from 'lucide-react';
import SectionHeading from '@/components/ui/SectionHeading';
import Reveal from '@/components/ui/Reveal';
import { getIcon } from '@/lib/icons';
import { ABOUT_VALUES } from '@/lib/content';

export default function Values() {
  return (
    <section className="px-4 py-20 sm:px-6 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Values"
          eyebrowIcon={Heart}
          title="What we optimize for"
          description="Six principles that shape every engagement, from the first call to the handover."
          className="mb-14"
        />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {ABOUT_VALUES.map((value, i) => {
            const Icon = getIcon(value.icon);
            return (
              <Reveal key={value.title} delay={i * 0.06}>
                <div className="border-gradient h-full rounded-2xl border border-border bg-surface/60 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-border-hover hover:bg-surface-alt/80">
                  <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-accent-violet/20 to-accent-cyan/20 ring-1 ring-inset ring-white/10">
                    <Icon size={20} className="text-accent-cyan" strokeWidth={1.75} />
                  </div>
                  <h3 className="mb-2 font-heading text-lg font-semibold tracking-tight text-ink">
                    {value.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-ink-muted">{value.description}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
