'use client';

import {
  CheckCircle2,
  Gauge,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  UsersRound,
} from 'lucide-react';
import { ButtonLink } from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import Container from '@/components/ui/Container';
import Reveal from '@/components/ui/Reveal';
import Section from '@/components/ui/Section';
import SectionIntro from '@/components/home/SectionIntro';
import HeroImage from '@/components/visuals/HeroImage';

const outcomes = [
  {
    title: 'Faster Project Execution',
    description: 'Reduce delays and help teams move confidently from idea to delivery.',
    icon: Gauge,
  },
  {
    title: 'Less Manual Work',
    description: 'Automate repetitive activities so people can focus on higher-value decisions.',
    icon: Sparkles,
  },
  {
    title: 'Greater Consistency',
    description: 'Support reliable delivery and quality across teams and projects.',
    icon: CheckCircle2,
  },
  {
    title: 'Better Collaboration',
    description: 'Connect human expertise with AI assistance throughout the delivery journey.',
    icon: UsersRound,
  },
];

const principles = [
  ['Useful', 'Focused on real work and measurable improvements.'],
  ['Responsible', 'Designed to support people, with human judgment always in control.'],
  ['Adaptable', 'Built for the needs of modern teams and evolving organizations.'],
] as const;

export default function PlatformPage() {
  return (
    <>
      <section className="relative flex min-h-[calc(100vh-5rem)] items-center overflow-hidden py-16 lg:min-h-[calc(100vh-6rem)] lg:py-20">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_72%_42%,rgba(53,106,230,0.09),transparent_30%)]" aria-hidden="true" />
        <Container className="relative grid min-w-0 items-center gap-14 lg:grid-cols-[1.02fr_0.98fr]">
          <Reveal className="min-w-0 max-w-3xl">
            <p className="eyebrow">Eighty4Labs solutions</p>
            <h1 className="display-title mt-6">
              AI-powered software delivery, <span className="text-accent">built around people</span>
            </h1>
            <p className="body-large mt-7 max-w-2xl">
              Our technology helps organizations automate repetitive work, improve collaboration,
              and deliver software faster with greater consistency.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="#outcomes" className="w-full sm:w-auto">Explore the Benefits</ButtonLink>
              <ButtonLink href="/contact" variant="secondary" className="w-full sm:w-auto">Talk With Us</ButtonLink>
            </div>
          </Reveal>
          <HeroImage variant="platform" />
        </Container>
      </section>

      <Section id="outcomes" className="border-t border-border bg-surface">
        <SectionIntro
          eyebrow="What our technology enables"
          title="Better outcomes across software delivery"
          align="center"
        >
          <p>Practical AI that helps teams work with greater speed, focus, and confidence.</p>
        </SectionIntro>
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {outcomes.map(({ title, description, icon: Icon }, index) => (
            <Reveal key={title} delay={(index % 4) * 0.06}>
              <Card className="h-full min-h-60">
                <Icon size={21} className="text-accent" strokeWidth={1.5} />
                <h3 className="card-title mt-8">{title}</h3>
                <p className="mt-3 text-sm leading-6 text-ink-muted">{description}</p>
              </Card>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section>
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <SectionIntro
            eyebrow="Human + AI partnership"
            title="AI should amplify great teams"
          >
            <p>
              We combine human expertise with artificial intelligence to simplify work from
              idea to execution while keeping people responsible for important decisions.
            </p>
          </SectionIntro>
          <Reveal>
            <div className="rounded-[28px] border border-border bg-surface p-6 sm:p-8">
              <div className="grid gap-3 sm:grid-cols-3">
                {principles.map(([title, description], index) => (
                  <div key={title} className={`rounded-2xl border p-5 ${index === 1 ? 'border-accent/35 bg-surface-soft' : 'border-border bg-canvas'}`}>
                    <p className="font-heading text-base font-semibold">{title}</p>
                    <p className="mt-3 text-sm leading-6 text-ink-muted">{description}</p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </Section>

      <Section className="border-y border-border bg-surface">
        <Reveal className="mx-auto max-w-4xl text-center">
          <RefreshCw size={27} className="mx-auto text-accent" />
          <p className="eyebrow mt-7">Our direction</p>
          <h2 className="section-title mt-6">Make software delivery simpler, faster, and more efficient</h2>
          <p className="body-large mx-auto mt-6 max-w-2xl">
            We are building responsible AI solutions that reduce operational friction and give
            software teams more time to solve meaningful problems.
          </p>
        </Reveal>
      </Section>

      <section className="relative overflow-hidden py-24 sm:py-28 lg:py-32">
        <Container>
          <Reveal className="mx-auto max-w-4xl text-center">
            <ShieldCheck size={27} className="mx-auto text-accent" />
            <h2 className="section-title mt-7">Explore what responsible AI could do for your organization</h2>
            <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
              <ButtonLink href="/contact" className="w-full sm:w-auto">Start a Conversation</ButtonLink>
              <ButtonLink href="/about" variant="secondary" className="w-full sm:w-auto">Why Eighty4Labs</ButtonLink>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
