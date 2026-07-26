import { Compass, ShieldCheck, Gauge, Users2 } from 'lucide-react';
import SectionHeading from '@/components/ui/SectionHeading';
import Reveal from '@/components/ui/Reveal';

const PRINCIPLES = [
  {
    icon: ShieldCheck,
    title: 'Guardrails are not optional',
    description:
      'Every agent ships with defined boundaries, approval flows for high-stakes actions, and a clear audit trail.',
  },
  {
    icon: Gauge,
    title: 'Evaluate before you trust',
    description:
      'We build evaluation harnesses alongside the system itself, so quality is measured continuously, not assumed.',
  },
  {
    icon: Users2,
    title: 'Humans stay in the loop',
    description:
      'Automation handles the repeatable work; people stay in control of judgment calls and exceptions.',
  },
  {
    icon: Compass,
    title: 'Outcomes over output',
    description:
      'We track hours saved and errors reduced — not features shipped or tokens processed.',
  },
];

export default function Approach() {
  return (
    <section id="approach" className="scroll-mt-28 px-4 py-20 sm:px-6 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Our approach"
          eyebrowIcon={Compass}
          title="Building AI responsibly, and effectively"
          description="Speed and safety aren't a trade-off when they're designed in from the start."
          align="left"
          className="mb-14"
        />

        <div className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2">
          {PRINCIPLES.map((principle, i) => (
            <Reveal key={principle.title} delay={i * 0.08} className="bg-surface/80 p-7">
              <principle.icon size={22} className="mb-4 text-accent-violet" strokeWidth={1.75} />
              <h3 className="mb-2 font-heading text-base font-semibold tracking-tight text-ink">
                {principle.title}
              </h3>
              <p className="text-sm leading-relaxed text-ink-muted">{principle.description}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
