import { BookOpen } from 'lucide-react';
import Eyebrow from '@/components/ui/Eyebrow';
import Reveal from '@/components/ui/Reveal';

export default function OurStory() {
  return (
    <section className="px-4 py-20 sm:px-6 sm:py-28">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 lg:grid-cols-[0.9fr,1.1fr] lg:gap-16">
        <div className="flex flex-col items-start gap-5">
          <Reveal>
            <Eyebrow icon={BookOpen}>Our story</Eyebrow>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="font-heading text-[clamp(1.8rem,3.6vw,2.75rem)] font-semibold leading-[1.1] tracking-tight text-ink">
              Founded on a simple frustration
            </h2>
          </Reveal>
        </div>

        <div className="flex flex-col gap-6">
          <Reveal delay={0.1}>
            <p className="text-base leading-relaxed text-ink-muted">
              eighty4labs started in 2021 because we kept seeing the same pattern: teams excited about AI,
              a slide deck full of promise, and then nothing that actually shipped. Pilots stalled in
              procurement. Prototypes never made it past a demo. The gap wasn&apos;t ambition — it was
              engineering.
            </p>
          </Reveal>
          <Reveal delay={0.18}>
            <p className="text-base leading-relaxed text-ink-muted">
              So we built a studio around closing that gap. Small, senior teams who treat AI systems
              like production software from day one — with evaluation, monitoring, and guardrails
              baked in, not bolted on after something breaks.
            </p>
          </Reveal>
          <Reveal delay={0.26}>
            <p className="text-base leading-relaxed text-ink-muted">
              Since then we&apos;ve shipped agents, automations, and AI-native products across
              logistics, legal, fintech, and manufacturing — always with the same rule: if it
              doesn&apos;t work in production, it doesn&apos;t count as done.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
