'use client';

import { BriefcaseBusiness, Mail, MapPin, Scale, ShieldCheck, Sparkles } from 'lucide-react';
import Card from '@/components/ui/Card';
import Container from '@/components/ui/Container';
import Reveal from '@/components/ui/Reveal';
import Section from '@/components/ui/Section';
import SectionIntro from '@/components/home/SectionIntro';
import ContactForm from './ContactForm';
import ContactVisual from './ContactVisual';
import { CONTACT_DETAILS } from '@/lib/contact';

const interests = [
  ['Product Vision', 'Discuss the future of AI Employees, Digital Workforces, and organizational intelligence.'],
  ['Partnerships', 'Explore strategic, technology, research, or industry collaboration.'],
  ['Research', 'Exchange ideas around human–AI collaboration, governance, authority, memory, and organizational learning.'],
  ['Investment', 'Discuss the long-term company vision and future direction.'],
  ['Careers', 'Express interest in contributing to Eighty4Labs as the company evolves.'],
  ['Media', 'Request company information or discuss the Eighty4Labs vision.'],
] as const;

export default function ContactPage() {
  return (
    <>
      <section className="relative overflow-hidden pb-20 pt-16 sm:pb-24 lg:pb-28 lg:pt-20">
        <Container className="grid items-center gap-12 lg:grid-cols-[1.08fr_0.92fr]">
          <Reveal className="max-w-3xl">
            <p className="eyebrow">Contact Eighty4Labs</p>
            <h1 className="display-title mt-6">
              Let’s explore the <span className="text-accent">future of work</span> together
            </h1>
            <p className="body-large mt-7">
              Whether you are interested in the Eighty4Labs vision, future collaboration,
              research, partnerships, investment conversations, or simply want to exchange
              ideas, we would be pleased to hear from you.
            </p>
          </Reveal>
          <ContactVisual />
        </Container>
      </section>

      <section className="border-y border-border bg-surface py-24 sm:py-28 lg:py-[120px]">
        <Container className="grid gap-10 lg:grid-cols-[0.72fr_1.28fr] lg:gap-14">
          <div>
            <Reveal>
              <p className="eyebrow">Contact information</p>
              <h2 className="section-title mt-6">Start a thoughtful conversation</h2>
              <p className="body-large mt-7">
                We welcome considered conversations about responsible AI Employees, Digital
                Workforces, and the future of human–AI organizations.
              </p>
            </Reveal>
            <Reveal className="mt-10 space-y-4" delay={0.08}>
              <div className="flex items-start gap-4 rounded-2xl border border-border bg-canvas p-5">
                <Mail size={18} className="mt-0.5 text-accent" />
                <div>
                  <p className="text-xs uppercase tracking-[0.16em] text-ink-faint">Email</p>
                  <p className="mt-2 text-sm text-ink">{CONTACT_DETAILS.email}</p>
                  <p className="mt-1 text-xs text-ink-faint">{CONTACT_DETAILS.confirmationStatus}</p>
                </div>
              </div>
              <div className="flex items-start gap-4 rounded-2xl border border-border bg-canvas p-5">
                <MapPin size={18} className="mt-0.5 text-accent" />
                <div>
                  <p className="text-xs uppercase tracking-[0.16em] text-ink-faint">Location</p>
                  <p className="mt-2 text-sm text-ink">{CONTACT_DETAILS.location}</p>
                  <p className="mt-1 text-xs text-ink-faint">{CONTACT_DETAILS.confirmationStatus}</p>
                </div>
              </div>
            </Reveal>
          </div>
          <Reveal delay={0.08}>
            <ContactForm />
          </Reveal>
        </Container>
      </section>

      <Section>
        <SectionIntro eyebrow="Start a conversation" title="Ideas worth exploring together" />
        <div className="mt-12 grid gap-x-10 md:grid-cols-2">
          {interests.map(([title, text], index) => (
            <Reveal key={title} delay={(index % 2) * 0.04}>
              <article className="border-b border-border py-7">
                <div className="flex gap-4">
                  <span className="mt-1 text-xs text-accent">0{index + 1}</span>
                  <div>
                    <h3 className="font-heading text-lg font-semibold">{title}</h3>
                    <p className="mt-2 text-sm leading-6 text-ink-muted">{text}</p>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section className="border-y border-border bg-surface">
        <SectionIntro
          eyebrow="How we engage"
          title={
            <>
              Thoughtful conversations.
              <br />
              Responsible ideas.
            </>
          }
        />
        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {[
            ['Clarity', 'We value clear, honest, and meaningful communication.', Sparkles],
            ['Respect', 'We approach every conversation with professionalism and respect.', ShieldCheck],
            ['Responsibility', 'We believe discussions about AI should consider governance, accountability, and human impact.', Scale],
          ].map(([title, text, Icon], index) => (
            <Reveal key={String(title)} delay={index * 0.06}>
              <Card className="h-full bg-canvas">
                <Icon size={19} className="text-accent" />
                <h3 className="card-title mt-7">{String(title)}</h3>
                <p className="mt-3 text-sm leading-6 text-ink-muted">{String(text)}</p>
              </Card>
            </Reveal>
          ))}
        </div>
      </Section>

      <section className="relative overflow-hidden py-24 sm:py-28 lg:py-36">
        <div className="absolute left-1/2 top-1/2 h-px w-2/3 -translate-x-1/2 bg-gradient-to-r from-transparent via-accent/25 to-transparent" aria-hidden="true" />
        <Container className="relative">
          <Reveal className="mx-auto max-w-4xl text-center">
            <BriefcaseBusiness size={24} className="mx-auto text-accent" />
            <h2 className="section-title mt-7">
              Technology may build the future,
              <br className="hidden sm:block" /> but <span className="text-accent">trust</span>{' '}
              determines whether people will use it.
            </h2>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
