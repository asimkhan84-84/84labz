'use client';

import {
  ArrowRight,
  BrainCircuit,
  CheckCircle2,
  Lightbulb,
  Network,
  Rocket,
  Sparkles,
  UsersRound,
} from 'lucide-react';
import { ButtonLink } from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import Container from '@/components/ui/Container';
import Reveal from '@/components/ui/Reveal';
import Section from '@/components/ui/Section';
import SectionIntro from './SectionIntro';
import HeroImage from '@/components/visuals/HeroImage';

const solutions = [
  {
    title: 'Reduce Repetitive Work',
    description: 'Automate time-consuming activities across the software development lifecycle.',
    icon: Sparkles,
  },
  {
    title: 'Deliver Projects Faster',
    description: 'Help teams move from ideas to execution with greater speed and consistency.',
    icon: Rocket,
  },
  {
    title: 'Strengthen Collaboration',
    description: 'Bring human expertise and artificial intelligence together around shared goals.',
    icon: UsersRound,
  },
];

const advantages = [
  'More time for creativity and problem-solving',
  'Greater consistency across software delivery',
  'Better use of organizational knowledge',
  'Responsible AI that keeps people in control',
];

export default function HomePage() {
  return (
    <>
      <section className="relative flex min-h-[calc(100vh-5rem)] items-center overflow-hidden py-16 lg:min-h-[calc(100vh-6rem)] lg:py-20">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_72%_42%,rgba(53,106,230,0.10),transparent_30%)]" aria-hidden="true" />
        <Container className="relative grid min-w-0 items-center gap-14 lg:grid-cols-[1.06fr_0.94fr] lg:gap-12">
          <Reveal className="min-w-0 max-w-3xl">
            <p className="eyebrow">AI-powered software delivery</p>
            <h1 className="display-title mt-6">
              Build software <span className="text-accent">faster, smarter,</span> and with less manual work
            </h1>
            <p className="body-large mt-7 max-w-2xl">
              Eighty4Labs develops responsible AI solutions that simplify software delivery
              from idea to execution, helping teams focus on creativity and innovation.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="/platform" className="w-full sm:w-auto">Explore Our Solutions</ButtonLink>
              <ButtonLink href="/contact" variant="secondary" className="w-full sm:w-auto">Start a Conversation</ButtonLink>
            </div>
          </Reveal>
          <HeroImage variant="home" />
        </Container>
      </section>

      <Section id="vision" className="border-t border-border bg-surface">
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-end">
          <SectionIntro eyebrow="Who we are" title="Building practical AI for the way teams work" />
          <Reveal>
            <p className="body-large">
              We are a technology company focused on reducing repetitive work throughout the
              software development lifecycle while keeping people at the center of every decision.
            </p>
          </Reveal>
        </div>
      </Section>

      <Section>
        <SectionIntro
          eyebrow="What we do"
          title="Simpler software delivery through responsible AI"
        />
        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {solutions.map(({ title, description, icon: Icon }, index) => (
            <Reveal key={title} delay={index * 0.07}>
              <Card className="h-full min-h-60">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-surface-soft text-accent">
                  <Icon size={20} strokeWidth={1.5} />
                </div>
                <h3 className="card-title mt-8">{title}</h3>
                <p className="mt-3 text-sm leading-6 text-ink-muted">{description}</p>
              </Card>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section className="border-y border-border bg-surface">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <SectionIntro
            eyebrow="Why Eighty4Labs"
            title="Technology should make great teams even better"
          >
            <p>
              Our solutions are designed to increase productivity without adding complexity.
            </p>
          </SectionIntro>
          <Reveal>
            <div className="grid gap-3 sm:grid-cols-2">
              {advantages.map((item) => (
                <div key={item} className="flex min-h-28 items-start gap-3 rounded-2xl border border-border bg-canvas p-5">
                  <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-accent" />
                  <p className="text-sm leading-6 text-ink-muted">{item}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </Section>

      <Section>
        <Reveal className="mx-auto max-w-4xl text-center">
          <Lightbulb size={27} className="mx-auto text-accent" />
          <p className="eyebrow mt-7">Our vision</p>
          <h2 className="section-title mt-6">A future where software teams spend less time on repetition and more time creating</h2>
          <p className="body-large mx-auto mt-6 max-w-2xl">
            Our goal is to make software delivery faster, more consistent, and more efficient
            through AI that works alongside people responsibly.
          </p>
        </Reveal>
      </Section>

      <section className="relative overflow-hidden border-t border-border bg-surface py-24 sm:py-28 lg:py-32">
        <Container>
          <Reveal className="mx-auto max-w-4xl text-center">
            <Network size={27} className="mx-auto text-accent" />
            <h2 className="section-title mt-7">Let&apos;s build a smarter way to deliver software</h2>
            <p className="body-large mx-auto mt-6 max-w-xl">Explore what responsible AI could make possible for your organization.</p>
            <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
              <ButtonLink href="/platform" className="w-full sm:w-auto">Explore Our Solutions</ButtonLink>
              <ButtonLink href="/contact" variant="secondary" className="w-full sm:w-auto">Contact Eighty4Labs</ButtonLink>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
