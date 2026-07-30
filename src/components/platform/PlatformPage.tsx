'use client';

import {
  ArrowDown,
  ArrowRight,
  BadgeCheck,
  BrainCircuit,
  BriefcaseBusiness,
  Check,
  CircleUserRound,
  FileKey,
  Fingerprint,
  History,
  Layers3,
  Lightbulb,
  LockKeyhole,
  MemoryStick,
  Network,
  Orbit,
  RefreshCw,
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
import SectionIntro from '@/components/home/SectionIntro';

const engineNodes = [
  [Fingerprint, 'Identity'],
  [Target, 'Responsibilities'],
  [MemoryStick, 'Memory'],
  [FileKey, 'Authority'],
  [UsersRound, 'Collaboration'],
  [BadgeCheck, 'Accountability'],
  [ShieldCheck, 'Governance'],
  [History, 'Experience'],
] as const;

const employeeCapabilities = [
  {
    title: 'Permanent Professional Identity',
    text: 'Every AI Employee maintains a defined role, responsibilities, working context, and professional identity throughout its lifecycle.',
    icon: Fingerprint,
  },
  {
    title: 'Organizational Memory',
    text: 'AI Employees can understand organizational documents, projects, meetings, terminology, decisions, policies, and historical context.',
    icon: MemoryStick,
  },
  {
    title: 'Responsibility and Ownership',
    text: 'They are designed to own continuing responsibilities rather than respond only to isolated requests.',
    icon: Target,
  },
  {
    title: 'Team Collaboration',
    text: 'They coordinate with human professionals and other AI Employees across roles and departments.',
    icon: UsersRound,
  },
  {
    title: 'Configurable Authority',
    text: 'Their ability to recommend, prepare, execute, or escalate work is controlled by organizational policy.',
    icon: FileKey,
  },
  {
    title: 'Outcome-Based Improvement',
    text: 'They improve through validated decisions, human feedback, successful outcomes, failures, and organizational experience.',
    icon: RefreshCw,
  },
];

const layers = [
  {
    name: 'Global Layer',
    description: 'The permanent Eighty4Labs foundation shared across the platform.',
    examples: [
      'Core principles',
      'Professional ethics',
      'Platform intelligence',
      'Security standards',
      'Communication standards',
      'Product standards',
    ],
  },
  {
    name: 'Organization Layer',
    description: 'The customer-specific environment in which AI Employees operate.',
    examples: [
      'Business processes',
      'Policies',
      'Terminology',
      'Culture',
      'Approval rules',
      'Department structure',
    ],
  },
  {
    name: 'Employee Layer',
    description: 'The individual identity and current working state of each AI Employee.',
    examples: [
      'Name and role',
      'Responsibilities',
      'Assignments',
      'Working context',
      'Performance history',
      'Professional relationships',
    ],
  },
];

function PlatformHeroVisual() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.97 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
      className="relative mx-auto aspect-[1/1.02] w-full max-w-[570px] overflow-hidden rounded-[28px] border border-border bg-surface"
      aria-hidden="true"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(53,106,230,0.11),transparent_46%)]" />
      <div className="absolute left-1/2 top-1/2 h-[76%] w-[76%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-border-strong" />
      <div className="absolute left-[14%] right-[14%] top-1/2 h-px bg-gradient-to-r from-transparent via-accent/30 to-transparent" />
      <div className="absolute bottom-[14%] left-1/2 top-[14%] w-px bg-gradient-to-b from-transparent via-accent/30 to-transparent" />

      <motion.div
        animate={{ scale: [1, 1.025, 1] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute left-1/2 top-1/2 z-20 flex h-36 w-36 -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full border border-accent/45 bg-canvas sm:h-44 sm:w-44"
      >
        <BrainCircuit size={28} className="text-accent" strokeWidth={1.4} />
        <span className="mt-3 text-center font-heading text-xs font-semibold sm:text-sm">
          AI Employee
          <br />
          Engine
        </span>
      </motion.div>

      {[
        { label: 'AI models', icon: Sparkles, pos: 'left-[5%] top-[12%]' },
        { label: 'Organization knowledge', icon: Layers3, pos: 'right-[4%] top-[10%]' },
        { label: 'Human governance', icon: Scale, pos: 'left-[5%] bottom-[12%]' },
        { label: 'Digital departments', icon: Network, pos: 'right-[4%] bottom-[11%]' },
      ].map(({ label, icon: Icon, pos }, index) => (
        <motion.div
          key={label}
          animate={{ y: [0, index % 2 ? 3 : -3, 0] }}
          transition={{ duration: 6 + index, repeat: Infinity, ease: 'easeInOut' }}
          className={`absolute ${pos} z-10 flex max-w-[132px] items-center gap-2 rounded-xl border border-border bg-surface-elevated px-3 py-2.5`}
        >
          <Icon size={15} className={index === 2 ? 'text-accent' : 'text-ink-muted'} />
          <span className="text-[10px] font-medium leading-4 text-ink-muted">{label}</span>
        </motion.div>
      ))}

      <div className="absolute left-1/2 top-[8%] -translate-x-1/2 rounded-full border border-border bg-canvas px-3 py-2 text-[9px] uppercase tracking-[0.15em] text-ink-faint">
        Intelligence enters
      </div>
      <div className="absolute bottom-[7%] left-1/2 flex -translate-x-1/2 gap-2">
        {[0, 1, 2].map((item) => (
          <motion.span
            key={item}
            animate={{ y: [0, -3, 0] }}
            transition={{ duration: 4, delay: item * 0.4, repeat: Infinity }}
            className="flex h-8 w-8 items-center justify-center rounded-full border border-accent/25 bg-canvas text-accent"
          >
            <CircleUserRound size={14} />
          </motion.span>
        ))}
      </div>
    </motion.div>
  );
}

export default function PlatformPage() {
  return (
    <>
      <section className="relative flex min-h-[calc(100vh-5rem)] items-center overflow-hidden py-16 lg:min-h-[calc(100vh-6rem)] lg:py-20">
        <div
          className="absolute inset-0 bg-[radial-gradient(circle_at_72%_42%,rgba(53,106,230,0.09),transparent_30%)]"
          aria-hidden="true"
        />
        <Container className="relative grid items-center gap-14 lg:grid-cols-[1.02fr_0.98fr]">
          <Reveal className="max-w-3xl">
            <p className="eyebrow">The Eighty4Labs platform</p>
            <h1 className="display-title mt-6">
              The intelligence layer behind{' '}
              <span className="text-accent">Digital Workforces</span>
            </h1>
            <p className="body-large mt-7 max-w-2xl">
              The Eighty4Labs platform is designed to transform AI intelligence into
              responsible AI Employees that can understand organizations, own
              responsibilities, collaborate with teams, and operate within human-defined
              authority.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="#ai-employees" className="w-full sm:w-auto">
                Explore AI Employees
              </ButtonLink>
              <ButtonLink href="/about" variant="secondary" className="w-full sm:w-auto">
                Our Company Vision
              </ButtonLink>
            </div>
          </Reveal>
          <PlatformHeroVisual />
        </Container>
      </section>

      <Section className="border-t border-border bg-surface">
        <SectionIntro
          eyebrow="AI Employee Engine"
          title="Intelligence alone does not create an organization"
          align="center"
        >
          <p>
            AI models can reason, generate, and analyze, but organizations require much more
            than intelligence.
          </p>
          <p>
            They require roles, responsibilities, memory, authority, collaboration,
            accountability, governance, and experience.
          </p>
          <p>
            The Eighty4Labs AI Employee Engine is designed to bring these capabilities together
            and transform AI intelligence into long-term organizational contributors.
          </p>
        </SectionIntro>

        <Reveal className="relative mx-auto mt-16 max-w-5xl" direction="scale">
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {engineNodes.map(([Icon, label]) => (
              <div
                key={label}
                className="flex min-h-28 items-center gap-3 rounded-2xl border border-border bg-canvas px-5"
              >
                <Icon size={18} className="text-accent" strokeWidth={1.5} />
                <span className="text-sm font-medium text-ink-muted">{label}</span>
              </div>
            ))}
          </div>
          <div className="relative z-10 mx-auto -my-2 flex h-36 w-36 flex-col items-center justify-center rounded-full border border-accent/45 bg-surface text-center shadow-[0_18px_55px_-30px_rgba(53,106,230,0.45)] lg:absolute lg:left-1/2 lg:top-1/2 lg:-translate-x-1/2 lg:-translate-y-1/2">
            <BrainCircuit size={24} className="text-accent" />
            <span className="mt-2 font-heading text-xs font-semibold">
              AI Employee
              <br />
              Engine
            </span>
          </div>
        </Reveal>
      </Section>

      <Section id="ai-employees">
        <SectionIntro
          eyebrow="AI Employee concept"
          title={
            <>
              More than an agent.
              <br />A responsible member of the organization.
            </>
          }
        >
          <p>
            Traditional agents are primarily designed to complete tasks. AI Employees are
            designed to fulfill professional responsibilities over time.
          </p>
        </SectionIntro>

        <div className="mt-14 grid gap-5 lg:grid-cols-2">
          {[
            {
              title: 'AI Agent',
              items: [
                'Completes individual tasks',
                'Usually waits for instructions',
                'Maintains limited context',
                'Has limited ownership',
                'Often operates independently',
                'Measures task completion',
              ],
              strong: false,
            },
            {
              title: 'Eighty4Labs AI Employee',
              items: [
                'Performs a defined professional role',
                'Owns ongoing responsibilities',
                'Builds organizational context',
                'Maintains accountability',
                'Collaborates with humans and AI Employees',
                'Focuses on business outcomes',
              ],
              strong: true,
            },
          ].map(({ title, items, strong }, index) => (
            <Reveal key={title} delay={index * 0.08}>
              <Card className={`h-full ${strong ? 'border-accent/35 bg-accent/[0.055]' : ''}`}>
                <div className="flex items-center gap-3">
                  {strong ? (
                    <CircleUserRound size={22} className="text-accent" />
                  ) : (
                    <Orbit size={22} className="text-ink-faint" />
                  )}
                  <h3 className="card-title">{title}</h3>
                </div>
                <ul className="mt-8 space-y-4">
                  {items.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm text-ink-muted">
                      <Check
                        size={15}
                        className={`mt-0.5 shrink-0 ${strong ? 'text-accent' : 'text-ink-faint'}`}
                      />
                      {item}
                    </li>
                  ))}
                </ul>
              </Card>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-7 rounded-2xl border border-border bg-surface px-6 py-5 text-center font-heading text-lg font-semibold sm:text-xl">
          Agents complete tasks. <span className="text-accent">Employees fulfill responsibilities.</span>
        </Reveal>
      </Section>

      <Section className="bg-surface">
        <SectionIntro
          eyebrow="Employee capabilities"
          title="Designed for long-term organizational contribution"
        >
          <p>
            Every AI Employee is designed around the characteristics required to operate
            responsibly as part of a human-led organization.
          </p>
        </SectionIntro>

        <div className="mt-16 divide-y divide-border border-y border-border">
          {employeeCapabilities.map(({ title, text, icon: Icon }, index) => (
            <Reveal key={title}>
              <article className="grid gap-6 py-9 md:grid-cols-[100px_1fr_1.2fr] md:items-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-border bg-canvas text-accent">
                  <Icon size={20} strokeWidth={1.45} />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.16em] text-ink-faint">
                    0{index + 1}
                  </p>
                  <h3 className="card-title mt-2">{title}</h3>
                </div>
                <p className="text-sm leading-7 text-ink-muted">{text}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section>
        <SectionIntro
          eyebrow="Two-brain architecture"
          title={
            <>
              Professional intelligence meets
              <br />
              organizational intelligence
            </>
          }
        >
          <p>
            Every AI Employee is designed around two distinct intelligence layers that work
            together while maintaining clear ownership boundaries.
          </p>
        </SectionIntro>

        <div className="mt-14 grid items-stretch gap-5 lg:grid-cols-[1fr_auto_1fr]">
          {[
            {
              title: 'Eighty4Labs Intelligence',
              description: 'The permanent professional intelligence supplied by the platform.',
              items: [
                'Professional knowledge',
                'Industry best practices',
                'Communication standards',
                'Ethical principles',
                'Employee behavior',
                'Platform capabilities',
              ],
              icon: Lightbulb,
            },
            {
              title: 'Organization Intelligence',
              description:
                'The private customer-specific knowledge that allows AI Employees to understand how an organization operates.',
              items: [
                'Documents',
                'Projects',
                'Meetings',
                'Policies',
                'Terminology',
                'Decisions',
                'Internal workflows',
                'Organizational experience',
              ],
              icon: LockKeyhole,
            },
          ].map(({ title, description, items, icon: Icon }, index) => (
            <div key={title} className="contents">
              <Reveal delay={index * 0.08}>
                <Card className="h-full">
                  <Icon size={24} className="text-accent" strokeWidth={1.4} />
                  <h3 className="card-title mt-7">{title}</h3>
                  <p className="mt-3 text-sm leading-6 text-ink-muted">{description}</p>
                  <div className="mt-7 grid gap-3 sm:grid-cols-2">
                    {items.map((item) => (
                      <span
                        key={item}
                        className="rounded-xl border border-border bg-surface px-3 py-2 text-xs text-ink-muted"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </Card>
              </Reveal>
              {index === 0 ? (
                <div className="flex items-center justify-center py-2">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full border border-accent/35 bg-accent/[0.08] text-accent">
                    <CircleUserRound size={20} />
                  </div>
                </div>
              ) : null}
            </div>
          ))}
        </div>
        <Reveal className="mt-7 rounded-2xl border border-accent/25 bg-accent/[0.05] px-6 py-5 text-center text-sm leading-6 text-ink">
          Eighty4Labs provides the employee intelligence.{' '}
          <span className="text-accent">The organization owns its knowledge.</span>
        </Reveal>
      </Section>

      <Section className="bg-surface">
        <SectionIntro
          eyebrow="Layered design"
          title={
            <>
              Consistent globally.
              <br />
              Adapted organizationally.
              <br />
              Individual by design.
            </>
          }
        >
          <p>
            The platform separates intelligence, identity, behavior, and context into clearly
            owned layers. This allows AI Employees to remain consistent while adapting naturally
            to each organization and role.
          </p>
        </SectionIntro>

        <div className="mx-auto mt-16 max-w-5xl space-y-4">
          {layers.map((layer, index) => (
            <Reveal key={layer.name} delay={index * 0.06}>
              <div
                className={`rounded-2xl border p-6 sm:p-8 ${
                  index === 2
                    ? 'border-accent/40 bg-accent/[0.065]'
                    : 'border-border bg-canvas'
                }`}
                style={{ marginInline: `${index * 3}%` }}
              >
                <div className="grid gap-7 lg:grid-cols-[0.8fr_1.2fr]">
                  <div>
                    <p className="text-xs uppercase tracking-[0.16em] text-ink-faint">
                      Layer 0{index + 1}
                    </p>
                    <h3 className="card-title mt-2">{layer.name}</h3>
                    <p className="mt-3 text-sm leading-6 text-ink-muted">{layer.description}</p>
                  </div>
                  <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
                    {layer.examples.map((example) => (
                      <span
                        key={example}
                        className="rounded-xl border border-border bg-surface px-3 py-2 text-xs text-ink-muted"
                      >
                        {example}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section>
        <SectionIntro
          eyebrow="Authority framework"
          title={
            <>
              Authority is defined by the organization,
              <br />
              never by the AI
            </>
          }
        >
          <p>
            Every AI Employee operates within configurable authority boundaries. When work
            falls outside those boundaries, the employee prepares, recommends, escalates, and
            waits for human direction.
          </p>
        </SectionIntro>

        <div className="relative mt-14 grid gap-5 lg:grid-cols-3">
          <div
            className="absolute left-[15%] right-[15%] top-8 hidden h-px bg-gradient-to-r from-accent/50 via-accent-secondary/35 to-border lg:block"
            aria-hidden="true"
          />
          {[
            ['Low Risk', 'AI may execute automatically within approved rules and policies.'],
            ['Medium Risk', 'AI prepares the work and requests human confirmation.'],
            ['Critical', 'Human approval is mandatory before any action is taken.'],
          ].map(([title, text], index) => (
            <Reveal key={title} delay={index * 0.08}>
              <Card className="h-full">
                <div className="flex items-center justify-between">
                  <span
                    className={`h-3 w-3 rounded-full border ${
                      index === 0
                        ? 'border-accent bg-accent'
                        : index === 1
                          ? 'border-accent/60 bg-accent/30'
                          : 'border-error bg-error/20'
                    }`}
                  />
                  <span className="text-xs text-ink-faint">Level {index + 1}</span>
                </div>
                <h3 className="card-title mt-8">{title}</h3>
                <p className="mt-3 text-sm leading-6 text-ink-muted">{text}</p>
              </Card>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-7 flex items-center gap-3 rounded-2xl border border-border bg-surface px-5 py-4">
          <ShieldCheck size={17} className="shrink-0 text-accent" />
          <p className="text-sm text-ink-muted">
            AI Employees never exceed their assigned authority.
          </p>
        </Reveal>
      </Section>

      <Section className="overflow-hidden bg-surface">
        <SectionIntro
          eyebrow="Continuous improvement"
          title={
            <>
              AI Employees become more valuable
              <br />
              through validated experience
            </>
          }
        >
          <p>
            AI Employees should not learn from assumptions alone. Their organizational
            intelligence should improve through approved decisions, feedback, and measurable
            business outcomes.
          </p>
        </SectionIntro>

        <div className="mt-14 grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
          <Reveal direction="scale">
            <div className="relative grid gap-3 rounded-[28px] border border-border bg-canvas p-5 sm:grid-cols-2 sm:p-8">
              {[
                'Learn',
                'Adapt',
                'Recommend',
                'Execute Within Authority',
                'Measure Outcomes',
                'Learn Again',
              ].map((item, index) => (
                <div
                  key={item}
                  className="flex min-h-20 items-center gap-4 rounded-2xl border border-border bg-surface px-4"
                >
                  <motion.span
                    animate={{ opacity: [0.45, 1, 0.45] }}
                    transition={{ duration: 4, delay: index * 0.35, repeat: Infinity }}
                    className="h-2 w-2 rounded-full bg-accent"
                  />
                  <span className="text-sm font-medium">{item}</span>
                  {index < 5 ? (
                    <ArrowRight size={14} className="ml-auto hidden text-ink-faint sm:block" />
                  ) : (
                    <RefreshCw size={14} className="ml-auto text-accent" />
                  )}
                </div>
              ))}
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <Card>
              <h3 className="card-title">Learn from</h3>
              <ul className="mt-6 space-y-3">
                {[
                  'Human feedback',
                  'Approved decisions',
                  'Successes',
                  'Failures',
                  'Customer preferences',
                  'Business outcomes',
                ].map((item) => (
                  <li key={item} className="flex gap-3 text-sm text-ink-muted">
                    <Check size={14} className="text-accent" />
                    {item}
                  </li>
                ))}
              </ul>
            </Card>
          </Reveal>
        </div>
        <Reveal className="mt-7 text-center font-heading text-lg font-semibold">
          Experience is built from <span className="text-accent">validated outcomes</span>, not
          assumptions.
        </Reveal>
      </Section>

      <Section>
        <SectionIntro
          eyebrow="Modular Digital Workforce"
          title={
            <>
              Start with one AI Employee.
              <br />
              Expand as the organization evolves.
            </>
          }
        >
          <p>
            Organizations should not be required to adopt a complete Digital Office at once.
            The platform vision allows them to begin with one employee or one department and
            expand gradually.
          </p>
        </SectionIntro>

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            'Business Analysis',
            'Product Management',
            'Solution Architecture',
            'Engineering',
            'Quality Assurance',
            'Security',
            'DevOps',
            'Operations',
          ].map((department, index) => (
            <Reveal key={department} delay={(index % 4) * 0.04}>
              <Card
                className={`h-full min-h-40 ${
                  index === 0 ? 'border-accent/40 bg-accent/[0.06]' : ''
                }`}
              >
                <BriefcaseBusiness
                  size={19}
                  className={index === 0 ? 'text-accent' : 'text-ink-faint'}
                />
                <h3 className="mt-7 font-heading text-base font-semibold">{department}</h3>
                <p className="mt-2 text-[10px] uppercase tracking-[0.15em] text-ink-faint">
                  {index === 0 ? 'Initial focus' : 'Future direction'}
                </p>
              </Card>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-10" direction="scale">
          <div className="grid gap-3 md:grid-cols-[1fr_auto_1fr_auto_1fr_auto_1fr] md:items-center">
            {['AI Employee', 'Department', 'Digital Software Company', 'Digital Workforce'].map(
              (item, index) => (
                <div key={item} className="contents">
                  <div className="rounded-2xl border border-border bg-surface px-4 py-6 text-center font-heading text-sm font-semibold">
                    {item}
                  </div>
                  {index < 3 ? (
                    <>
                      <ArrowRight className="mx-auto hidden text-accent md:block" size={16} />
                      <ArrowDown className="mx-auto text-accent md:hidden" size={16} />
                    </>
                  ) : null}
                </div>
              ),
            )}
          </div>
        </Reveal>
      </Section>

      <section className="relative overflow-hidden border-t border-border bg-surface py-24 sm:py-28 lg:py-36">
        <div className="absolute inset-0" aria-hidden="true">
          {[0, 1, 2].map((index) => (
            <motion.div
              key={index}
              animate={{ x: [0, index % 2 ? -8 : 8, 0] }}
              transition={{ duration: 9 + index, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute left-1/2 top-1/2 rounded-[28px] border border-border"
              style={{
                width: `${360 + index * 150}px`,
                height: `${140 + index * 70}px`,
                transform: `translate(-50%, -50%) translateY(${index * 10}px)`,
              }}
            />
          ))}
        </div>
        <Container className="relative">
          <Reveal className="mx-auto max-w-4xl text-center">
            <Waypoints size={28} className="mx-auto text-accent" strokeWidth={1.4} />
            <h2 className="section-title mt-7">
              Building the organizational layer
              <br className="hidden sm:block" /> for the future of work
            </h2>
            <p className="body-large mx-auto mt-6 max-w-2xl">
              Eighty4Labs is exploring how AI Employees can work responsibly alongside human
              teams while preserving organizational knowledge, accountability, and human
              control.
            </p>
            <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
              <ButtonLink href="/about" className="w-full sm:w-auto">
                Learn Why We Exist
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
