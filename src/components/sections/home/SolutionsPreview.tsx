import Link from 'next/link';
import { Boxes, ArrowUpRight } from 'lucide-react';
import SectionHeading from '@/components/ui/SectionHeading';
import Reveal from '@/components/ui/Reveal';
import { ButtonLink } from '@/components/ui/Button';
import { getIcon } from '@/lib/icons';
import { SOLUTIONS } from '@/lib/content';

export default function SolutionsPreview() {
  const preview = SOLUTIONS.slice(0, 4);

  return (
    <section className="px-4 py-20 sm:px-6 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <div className="mb-14 flex flex-col items-start justify-between gap-8 sm:flex-row sm:items-end">
          <SectionHeading
            eyebrow="Solutions"
            eyebrowIcon={Boxes}
            title="Built around your workflow"
            align="left"
            className="mb-0"
          />
          <Reveal delay={0.1}>
            <ButtonLink href="/solutions" variant="secondary">
              View all solutions
            </ButtonLink>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {preview.map((solution, i) => {
            const Icon = getIcon(solution.icon);
            return (
              <Reveal key={solution.id} delay={i * 0.08}>
                <Link
                  href={`/solutions#${solution.id}`}
                  className="border-gradient group relative flex h-full flex-col gap-4 overflow-hidden rounded-2xl border border-border bg-surface/60 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-border-hover hover:bg-surface-alt/80 focus-ring"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-accent-violet/20 to-accent-cyan/20 ring-1 ring-inset ring-white/10">
                      <Icon size={20} className="text-accent-cyan" strokeWidth={1.75} />
                    </div>
                    <ArrowUpRight
                      size={18}
                      className="text-ink-faint transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent-cyan"
                    />
                  </div>
                  <h3 className="font-heading text-lg font-semibold tracking-tight text-ink">
                    {solution.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-ink-muted">{solution.description}</p>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
