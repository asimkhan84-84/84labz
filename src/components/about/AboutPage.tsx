'use client';

import {
  Compass,
  Lightbulb,
  Scale,
  Sparkles,
  Target,
  UsersRound,
} from 'lucide-react';
import { ButtonLink } from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import Container from '@/components/ui/Container';
import Reveal from '@/components/ui/Reveal';
import Section from '@/components/ui/Section';
import SectionIntro from '@/components/home/SectionIntro';
import HeroImage from '@/components/visuals/HeroImage';

const values = [
  {
    title: 'Human First',
    description: 'AI should strengthen people, not remove their judgment or responsibility.',
    icon: UsersRound,
  },
  {
    title: 'Practical Impact',
    description: 'Technology matters when it improves real work and creates meaningful value.',
    icon: Target,
  },
  {
    title: 'Responsible Progress',
    description: 'Innovation should earn trust through clarity, care, and accountability.',
    icon: Scale,
  },
  {
    title: 'Continuous Learning',
    description: 'We stay curious, learn from outcomes, and improve with purpose.',
    icon: Lightbulb,
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="relative flex min-h-[calc(100vh-5rem)] items-center overflow-hidden py-16 lg:min-h-[calc(100vh-6rem)] lg:py-20">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_72%_42%,rgba(53,106,230,0.09),transparent_30%)]" aria-hidden="true" />
        <Container className="relative grid min-w-0 items-center gap-14 lg:grid-cols-[1.04fr_0.96fr]">
          <Reveal className="min-w-0 max-w-3xl">
            <p className="eyebrow">About Eighty4Labs</p>
            <h1 className="display-title mt-6">
              Making software delivery <span className="text-accent">simpler through AI</span>
            </h1>
            <p className="body-large mt-7 max-w-2xl">
              We are building responsible AI solutions that reduce repetitive work and help
              software teams deliver better outcomes with less manual effort.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="#story" className="w-full sm:w-auto">Why We Started</ButtonLink>
              <ButtonLink href="/contact" variant="secondary" className="w-full sm:w-auto">Connect With Us</ButtonLink>
            </div>
          </Reveal>
          <HeroImage variant="about" />
        </Container>
      </section>

      <Section id="story" className="border-t border-border bg-surface">
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-end">
          <SectionIntro eyebrow="Why we started" title="Great teams should spend more time creating" />
          <Reveal>
            <p className="body-large">
              Software delivery still involves too much repetitive coordination and manual work.
              Eighty4Labs began with the belief that responsible AI can make that work simpler
              while giving people more room for creativity, judgment, and innovation.
            </p>
          </Reveal>
        </div>
      </Section>

      <Section>
        <div className="grid gap-5 lg:grid-cols-2">
          <Reveal>
            <Card className="h-full min-h-72">
              <Compass size={24} className="text-accent" />
              <p className="eyebrow mt-8 !text-[11px]">Our mission</p>
              <h2 className="mt-4 font-heading text-2xl font-semibold leading-snug sm:text-3xl">
                Help organizations deliver software faster and more efficiently through responsible AI.
              </h2>
            </Card>
          </Reveal>
          <Reveal delay={0.08}>
            <Card className="h-full min-h-72 border-accent/25 bg-surface-soft">
              <Sparkles size={24} className="text-accent" />
              <p className="eyebrow mt-8 !text-[11px]">Our vision</p>
              <h2 className="mt-4 font-heading text-2xl font-semibold leading-snug sm:text-3xl">
                A future where AI handles repetition and people focus on meaningful problems.
              </h2>
            </Card>
          </Reveal>
        </div>
      </Section>

      <Section className="border-y border-border bg-surface">
        <SectionIntro eyebrow="Our values" title="The principles that guide our work" align="center" />
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {values.map(({ title, description, icon: Icon }, index) => (
            <Reveal key={title} delay={(index % 4) * 0.06}>
              <Card className="h-full min-h-56 bg-canvas">
                <Icon size={21} className="text-accent" strokeWidth={1.5} />
                <h3 className="card-title mt-8">{title}</h3>
                <p className="mt-3 text-sm leading-6 text-ink-muted">{description}</p>
              </Card>
            </Reveal>
          ))}
        </div>
      </Section>

      <section className="relative overflow-hidden py-24 sm:py-28 lg:py-32">
        <Container>
          <Reveal className="mx-auto max-w-4xl text-center">
            <Lightbulb size={27} className="mx-auto text-accent" />
            <h2 className="section-title mt-7">A more human future for software delivery</h2>
            <p className="body-large mx-auto mt-6 max-w-2xl">
              We believe the best technology expands what people can achieve while keeping
              human purpose and responsibility at the center.
            </p>
            <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
              <ButtonLink href="/platform" className="w-full sm:w-auto">Explore Our Solutions</ButtonLink>
              <ButtonLink href="/contact" variant="secondary" className="w-full sm:w-auto">Start a Conversation</ButtonLink>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
