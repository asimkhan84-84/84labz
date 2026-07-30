'use client';

import {
  ArrowDown,
  ArrowRight,
  BadgeCheck,
  BrainCircuit,
  CheckCircle2,
  CircleDot,
  FileText,
  History,
  Lightbulb,
  ListChecks,
  MessagesSquare,
  Network,
  Orbit,
  Scale,
  ShieldCheck,
  Sparkles,
  Target,
  UsersRound,
  Waypoints,
} from 'lucide-react';
import { motion } from 'framer-motion';
import { ButtonLink } from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import Container from '@/components/ui/Container';
import Reveal from '@/components/ui/Reveal';
import Section from '@/components/ui/Section';
import OrganizationVisual from './OrganizationVisual';
import SectionIntro from './SectionIntro';

const capabilities = [
  {
    title: 'Responsibilities',
    description:
      'AI Employees operate within clearly defined professional roles and areas of responsibility.',
    icon: ListChecks,
    span: 'lg:col-span-5',
  },
  {
    title: 'Ownership',
    description:
      'They own ongoing responsibilities instead of completing isolated prompts.',
    icon: Target,
    span: 'lg:col-span-3',
  },
  {
    title: 'Organizational Context',
    description:
      'They understand projects, policies, terminology, decisions, and historical knowledge.',
    icon: History,
    span: 'lg:col-span-4',
  },
  {
    title: 'Collaboration',
    description:
      'They work with human professionals and other AI Employees as one coordinated team.',
    icon: UsersRound,
    span: 'lg:col-span-4',
  },
  {
    title: 'Defined Authority',
    description:
      'They operate within configurable authority and approval boundaries.',
    icon: ShieldCheck,
    span: 'lg:col-span-5',
  },
  {
    title: 'Continuous Improvement',
    description:
      'They improve through feedback, approved decisions, and validated business outcomes.',
    icon: Orbit,
    span: 'lg:col-span-3',
  },
];

const modelFlow = ['AI Models', 'AI Employee Engine', 'AI Employees', 'Departments', 'Digital Workforce'];

const inputs = [
  'Meeting transcripts',
  'Voice recordings',
  'Existing documents',
  'Manual notes',
  'Business ideas',
];

const outputs = [
  'Business Requirements',
  'Functional Requirements',
  'Non-Functional Requirements',
  'User Stories',
  'Acceptance Criteria',
  'Clarification Questions',
  'Initial Product Backlogs',
];

const roadmap = [
  'AI Business Analysis Department',
  'AI Product Management Department',
  'AI Architecture Department',
  'AI Engineering Department',
  'AI Quality Assurance Department',
  'AI DevOps Department',
  'Digital Software Company',
  'Digital Workforces Across Industries',
];

export default function HomePage() {
  return (
    <>
      <section className="relative flex min-h-[calc(100vh-5rem)] items-center overflow-hidden py-16 lg:min-h-[calc(100vh-6rem)] lg:py-20">
        <div
          className="absolute inset-0 bg-[radial-gradient(circle_at_72%_42%,rgba(53,106,230,0.10),transparent_30%)]"
          aria-hidden="true"
        />
        <Container className="relative grid items-center gap-14 lg:grid-cols-[1.08fr_0.92fr] lg:gap-10">
          <Reveal className="max-w-3xl">
            <p className="eyebrow">The future of human–AI collaboration</p>
            <h1 className="display-title mt-6">
              Building the{' '}
              <span className="text-accent">Digital Workforce</span>
              <br className="hidden sm:block" /> of Tomorrow
            </h1>
            <p className="body-large mt-7 max-w-2xl">
              Eighty4Labs is building an AI Employee Engine that enables organizations to
              create Digital Workforces where AI Employees and human professionals collaborate
              under human-defined authority.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="/platform" className="w-full sm:w-auto">
                Explore the Platform
              </ButtonLink>
              <ButtonLink href="#vision" variant="secondary" className="w-full sm:w-auto">
                Our Vision
              </ButtonLink>
            </div>
            <div className="mt-9 flex max-w-xl items-start gap-3 border-l border-accent/40 pl-4">
              <Scale size={18} className="mt-0.5 shrink-0 text-accent" strokeWidth={1.5} />
              <p className="text-sm leading-6 text-ink-muted">
                AI should amplify human intelligence, never replace human responsibility.
              </p>
            </div>
          </Reveal>
          <OrganizationVisual />
        </Container>
      </section>

      <Section id="vision" className="border-t border-border">
        <SectionIntro
          eyebrow="Our vision"
          title="A future where humans and AI work as one organization"
        >
          <p>
            Our vision is to build the world’s most trusted Digital Office, where human
            employees and AI Employees collaborate seamlessly to achieve meaningful business
            outcomes.
          </p>
          <p>
            Organizations will be able to create intelligent Digital Workforces that understand
            their business, preserve organizational knowledge, execute responsibilities, and
            continuously improve—while humans remain responsible for strategic and critical
            decisions.
          </p>
        </SectionIntro>

        <div className="mt-14 grid items-stretch gap-3 md:grid-cols-[1fr_auto_1fr_auto_1fr]">
          {[
            { label: 'Human Intelligence', icon: Lightbulb },
            { label: 'AI Capabilities', icon: BrainCircuit },
            { label: 'Trusted Digital Workforce', icon: Network },
          ].map(({ label, icon: Icon }, index) => (
            <div key={label} className="contents">
              <Reveal delay={index * 0.08} direction="scale">
                <Card className="flex h-full min-h-44 flex-col justify-between">
                  <Icon size={24} strokeWidth={1.5} className="text-accent" />
                  <h3 className="card-title mt-8">{label}</h3>
                </Card>
              </Reveal>
              {index < 2 ? (
                <div className="flex items-center justify-center py-2 text-2xl text-ink-faint">
                  {index === 0 ? '+' : '='}
                </div>
              ) : null}
            </div>
          ))}
        </div>
      </Section>

      <Section className="bg-surface">
        <div className="grid items-end gap-10 lg:grid-cols-2">
          <SectionIntro
            eyebrow="What we are building"
            title={
              <>
                Not another AI tool.
                <br />
                An organizational intelligence layer.
              </>
            }
          />
          <Reveal>
            <p className="body-large">
              Large language models provide intelligence. Eighty4Labs provides the
              organizational layer that transforms that intelligence into AI Employees with
              responsibilities, memory, authority, accountability, and the ability to
              collaborate.
            </p>
          </Reveal>
        </div>

        <Reveal className="mt-16" direction="scale">
          <div className="grid gap-3 md:grid-cols-[1fr_auto_1.35fr_auto_1fr_auto_1fr_auto_1fr] md:items-center">
            {modelFlow.map((item, index) => (
              <div key={item} className="contents">
                <div
                  className={`flex min-h-24 items-center justify-center rounded-2xl border px-4 text-center font-heading text-sm font-semibold ${
                    index === 1
                      ? 'border-accent/45 bg-accent/[0.09] text-ink'
                      : 'border-border bg-canvas text-ink-muted'
                  }`}
                >
                  {index === 1 ? <BrainCircuit size={18} className="mr-2 text-accent" /> : null}
                  {item}
                </div>
                {index < modelFlow.length - 1 ? (
                  <>
                    <ArrowRight
                      size={17}
                      className="mx-auto hidden text-ink-faint md:block"
                      aria-hidden="true"
                    />
                    <ArrowDown
                      size={17}
                      className="mx-auto text-ink-faint md:hidden"
                      aria-hidden="true"
                    />
                  </>
                ) : null}
              </div>
            ))}
          </div>
        </Reveal>
      </Section>

      <Section>
        <SectionIntro
          eyebrow="AI Employees"
          title={
            <>
              AI that behaves like an employee,
              <br />
              not a chatbot
            </>
          }
        >
          <p>
            AI Employees are designed to perform professional roles, own responsibilities,
            understand organizational context, and work as long-term members of a human-led
            organization.
          </p>
        </SectionIntro>

        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-12">
          {capabilities.map(({ title, description, icon: Icon, span }, index) => (
            <Reveal key={title} delay={(index % 3) * 0.07} className={span}>
              <Card className="group h-full min-h-56">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-surface text-accent transition-colors duration-300 group-hover:border-accent/30">
                  <Icon size={20} strokeWidth={1.5} />
                </div>
                <h3 className="card-title mt-8">{title}</h3>
                <p className="mt-3 text-sm leading-6 text-ink-muted">{description}</p>
              </Card>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section className="relative overflow-hidden border-y border-border bg-surface">
        <div
          className="absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,rgba(53,106,230,0.09),transparent_42%)]"
          aria-hidden="true"
        />
        <div className="relative">
          <SectionIntro
            eyebrow="Human-first governance"
            title="Humans remain in control"
            align="center"
          >
            <p className="font-heading text-xl font-semibold leading-relaxed text-ink sm:text-2xl">
              AI should amplify human intelligence, never replace human responsibility.
            </p>
            <p>
              Eighty4Labs is built around human-defined authority. AI Employees may analyze,
              recommend, coordinate, monitor, and execute approved work, but critical decisions
              remain with responsible human professionals.
            </p>
          </SectionIntro>

          <div className="relative mt-14 grid gap-5 lg:grid-cols-3">
            <div
              className="absolute left-[16%] right-[16%] top-8 hidden h-px bg-gradient-to-r from-transparent via-accent/35 to-transparent lg:block"
              aria-hidden="true"
            />
            {[
              {
                title: 'Recommend',
                description:
                  'AI analyzes information and presents evidence-based recommendations.',
                icon: Lightbulb,
              },
              {
                title: 'Execute Within Authority',
                description:
                  'AI performs approved, low-risk work within organizational policies.',
                icon: BadgeCheck,
              },
              {
                title: 'Escalate Critical Decisions',
                description:
                  'Important or high-risk decisions require human review and approval.',
                icon: Scale,
              },
            ].map(({ title, description, icon: Icon }, index) => (
              <Reveal key={title} delay={index * 0.08}>
                <Card className="relative h-full bg-canvas">
                  <span className="absolute right-6 top-6 font-heading text-xs text-ink-faint">
                    0{index + 1}
                  </span>
                  <div className="flex h-12 w-12 items-center justify-center rounded-full border border-accent/30 bg-accent/[0.07] text-accent">
                    <Icon size={20} strokeWidth={1.45} />
                  </div>
                  <h3 className="card-title mt-8">{title}</h3>
                  <p className="mt-3 text-sm leading-6 text-ink-muted">{description}</p>
                </Card>
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      <Section>
        <SectionIntro
          eyebrow="Where the journey begins"
          title="Starting with software business analysis"
        >
          <p>
            Our initial focus is an AI Business Analysis Department designed to understand
            meetings, documents, recordings, notes, and business ideas and transform them into
            structured software requirements.
          </p>
        </SectionIntro>

        <div className="mt-14 grid items-stretch gap-5 lg:grid-cols-[1fr_auto_1fr]">
          <Reveal>
            <Card className="h-full">
              <div className="flex items-center gap-3">
                <MessagesSquare size={20} className="text-accent" strokeWidth={1.5} />
                <h3 className="card-title">Possible inputs</h3>
              </div>
              <ul className="mt-7 space-y-4">
                {inputs.map((item) => (
                  <li key={item} className="flex items-center gap-3 text-sm text-ink-muted">
                    <CircleDot size={14} className="shrink-0 text-accent" />
                    {item}
                  </li>
                ))}
              </ul>
            </Card>
          </Reveal>

          <div className="flex items-center justify-center py-2 text-accent">
            <ArrowRight className="hidden lg:block" aria-hidden="true" />
            <ArrowDown className="lg:hidden" aria-hidden="true" />
          </div>

          <Reveal delay={0.08}>
            <Card className="h-full">
              <div className="flex items-center gap-3">
                <FileText size={20} className="text-accent" strokeWidth={1.5} />
                <h3 className="card-title">Possible outputs</h3>
              </div>
              <ul className="mt-7 grid gap-4 sm:grid-cols-2">
                {outputs.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-ink-muted">
                    <CheckCircle2 size={14} className="mt-0.5 shrink-0 text-accent" />
                    {item}
                  </li>
                ))}
              </ul>
            </Card>
          </Reveal>
        </div>

        <Reveal className="mt-8 flex items-start gap-3 rounded-2xl border border-border bg-surface px-5 py-4">
          <Sparkles size={16} className="mt-0.5 shrink-0 text-accent" />
          <p className="text-sm leading-6 text-ink-muted">
            The first department is intentionally focused. Future departments will expand the
            Digital Software Company vision over time.
          </p>
        </Reveal>
      </Section>

      <Section className="bg-surface">
        <SectionIntro
          eyebrow="Long-term direction"
          title={
            <>
              Start with one department.
              <br />
              Grow into a Digital Workforce.
            </>
          }
        >
          <p>
            Software delivery is the starting point. The long-term vision is an AI Employee
            Engine capable of supporting trusted Digital Workforces across multiple departments
            and industries.
          </p>
        </SectionIntro>

        <div className="relative mt-14">
          <div
            className="absolute bottom-8 left-5 top-8 w-px bg-border md:bottom-auto md:left-8 md:right-8 md:top-5 md:h-px md:w-auto"
            aria-hidden="true"
          />
          <ol className="relative grid gap-4 md:grid-cols-4">
            {roadmap.map((item, index) => (
              <Reveal key={item} as="li" delay={(index % 4) * 0.05}>
                <div
                  className={`relative flex h-full min-h-28 items-start gap-4 rounded-2xl border p-5 md:flex-col ${
                    index === 0
                      ? 'border-accent/45 bg-accent/[0.08]'
                      : 'border-border bg-canvas'
                  }`}
                >
                  <span
                    className={`relative z-10 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border text-[10px] font-semibold ${
                      index === 0
                        ? 'border-accent bg-accent text-white'
                        : 'border-border bg-surface text-ink-faint'
                    }`}
                  >
                    {index + 1}
                  </span>
                  <div>
                    <p className="text-sm font-medium leading-5 text-ink">{item}</p>
                    <p className="mt-2 text-[10px] uppercase tracking-[0.16em] text-ink-faint">
                      {index === 0 ? 'Initial focus' : 'Future direction'}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>

        <Reveal className="mt-10">
          <p className="text-xs uppercase tracking-[0.18em] text-ink-faint">
            Long-term vision areas
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {['Healthcare', 'Finance', 'Legal', 'Education', 'Construction'].map((industry) => (
              <span
                key={industry}
                className="rounded-full border border-border bg-canvas px-4 py-2 text-xs text-ink-muted"
              >
                {industry}
              </span>
            ))}
          </div>
        </Reveal>
      </Section>

      <section className="relative overflow-hidden border-t border-border py-24 sm:py-28 lg:py-36">
        <div className="absolute inset-0" aria-hidden="true">
          <div className="absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-border" />
          <div className="absolute left-1/2 top-1/2 h-[250px] w-[250px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-accent/15" />
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 50, repeat: Infinity, ease: 'linear' }}
            className="absolute left-1/2 top-1/2 h-[340px] w-[340px] -translate-x-1/2 -translate-y-1/2"
          >
            {[0, 90, 180, 270].map((rotation) => (
              <span
                key={rotation}
                className="absolute left-1/2 top-1/2 h-2 w-2 rounded-full border border-accent/50 bg-canvas"
                style={{
                  transform: `translate(-50%, -50%) rotate(${rotation}deg) translateY(-170px)`,
                }}
              />
            ))}
          </motion.div>
        </div>
        <Container className="relative">
          <Reveal className="mx-auto max-w-4xl text-center">
            <Waypoints size={28} className="mx-auto text-accent" strokeWidth={1.4} />
            <h2 className="section-title mt-7">
              The future of work will be built
              <br className="hidden sm:block" /> by humans and AI together
            </h2>
            <p className="body-large mx-auto mt-6 max-w-2xl">
              Eighty4Labs is exploring how trusted AI Employees can help organizations become
              more intelligent, productive, and adaptive while keeping humans responsible for
              critical decisions.
            </p>
            <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
              <ButtonLink href="/platform" className="w-full sm:w-auto">
                Discover the Platform
              </ButtonLink>
              <ButtonLink href="/contact" variant="secondary" className="w-full sm:w-auto">
                Connect With Us
              </ButtonLink>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
