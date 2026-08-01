'use client';

import { Mail, MapPin } from 'lucide-react';
import Container from '@/components/ui/Container';
import Reveal from '@/components/ui/Reveal';
import ContactForm from './ContactForm';
import HeroImage from '@/components/visuals/HeroImage';
import { CONTACT_DETAILS } from '@/lib/contact';

export default function ContactPage() {
  return (
    <>
      <section className="relative overflow-hidden pb-20 pt-16 sm:pb-24 lg:pb-28 lg:pt-20">
        <Container className="grid min-w-0 items-center gap-12 lg:grid-cols-[1.08fr_0.92fr]">
          <Reveal className="min-w-0 max-w-3xl">
            <p className="eyebrow">Contact Eighty4Labs</p>
            <h1 className="display-title mt-6">
              Let&apos;s build a <span className="text-accent">smarter future</span> for software delivery
            </h1>
            <p className="body-large mt-7">
              Connect with us about AI solutions, digital transformation, strategic
              partnerships, or enterprise innovation.
            </p>
          </Reveal>
          <HeroImage variant="contact" />
        </Container>
      </section>

      <section className="border-y border-border bg-surface py-24 sm:py-28 lg:py-[120px]">
        <Container className="grid gap-10 lg:grid-cols-[0.72fr_1.28fr] lg:gap-14">
          <div>
            <Reveal>
              <p className="eyebrow">Start a conversation</p>
              <h2 className="section-title mt-6">Tell us what you are exploring</h2>
              <p className="body-large mt-7">
                We welcome thoughtful conversations about practical and responsible uses of AI.
              </p>
            </Reveal>
            <Reveal className="mt-10 space-y-4" delay={0.08}>
              <div className="flex items-start gap-4 rounded-2xl border border-border bg-canvas p-5">
                <Mail size={18} className="mt-0.5 text-accent" />
                <div>
                  <p className="text-xs uppercase tracking-[0.16em] text-ink-faint">Email</p>
                  <p className="mt-2 text-sm text-ink">{CONTACT_DETAILS.email}</p>
                </div>
              </div>
              <div className="flex items-start gap-4 rounded-2xl border border-border bg-canvas p-5">
                <MapPin size={18} className="mt-0.5 text-accent" />
                <div>
                  <p className="text-xs uppercase tracking-[0.16em] text-ink-faint">Location</p>
                  <p className="mt-2 text-sm text-ink">{CONTACT_DETAILS.location}</p>
                </div>
              </div>
            </Reveal>
          </div>
          <Reveal delay={0.08}>
            <ContactForm />
          </Reveal>
        </Container>
      </section>
    </>
  );
}
