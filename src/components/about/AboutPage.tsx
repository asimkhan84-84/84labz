'use client';

import {
  ArrowDown,
  ArrowRight,
  BookOpen,
  BrainCircuit,
  BriefcaseBusiness,
  Check,
  CircleUserRound,
  Compass,
  FileText,
  Fingerprint,
  GitBranch,
  History,
  Lightbulb,
  LockKeyhole,
  MessageSquareQuote,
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
import SectionIntro from '@/components/home/SectionIntro';

// Set to false until approved founder information is available.
const SHOW_FOUNDER_PERSPECTIVE = true;

const problems = [
  ['Fragmented AI Tools', 'Disconnected tools do not share responsibilities or organizational context.', GitBranch],
  ['Repetitive Manual Work', 'Skilled professionals spend significant time on documentation, coordination, analysis, and recurring work.', FileText],
  ['Knowledge Silos', 'Important knowledge remains distributed across documents, meetings, projects, and individuals.', LockKeyhole],
  ['Inconsistent Processes', 'Work quality often depends on individual habits rather than shared organizational intelligence.', Orbit],
  ['Limited Accountability', 'Traditional AI interactions do not maintain long-term responsibility, ownership, or professional identity.', Fingerprint],
  ['Slow Organizational Learning', 'Outcomes and past decisions are rarely converted into usable organizational experience.', History],
] as const;

const principles = [
  ['Employees Before Tools', 'We focus on AI Employees with roles, responsibilities, context, and accountability rather than disconnected AI utilities.'],
  ['Organization Before Automation', 'We design how AI operates within an organization, not only how it completes an individual task.'],
  ['Governance Before Autonomy', 'Human-defined authority and accountability guide every important decision and action.'],
  ['Outcomes Before Activity', 'The objective is not to generate more content or complete more tasks. The objective is to produce better business outcomes.'],
  ['Experience Before Assumptions', 'AI Employees should learn from approved decisions, feedback, successes, failures, and measurable outcomes.'],
] as const;

const journey = [
  'Research and Foundation',
  'AI Business Analysis Department',
  'AI Product Management Department',
  'AI Architecture Department',
  'AI Engineering Department',
  'AI Quality Assurance Department',
  'AI DevOps Department',
  'Digital Software Company',
  'Digital Workforces Across Industries',
];

function AboutHeroVisual() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.97 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
      className="relative mx-auto aspect-[1/0.94] w-full max-w-[570px] overflow-hidden rounded-[28px] border border-border bg-surface p-5 sm:p-8"
      aria-hidden="true"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_55%_50%,rgba(53,106,230,0.10),transparent_42%)]" />
      <div className="relative grid h-full grid-cols-[0.7fr_0.9fr_1fr] items-center gap-3">
        <div className="space-y-8">
          {[0, 1, 2, 3].map((item) => (
            <motion.span
              key={item}
              animate={{ x: [0, item % 2 ? -3 : 3, 0] }}
              transition={{ duration: 6 + item, repeat: Infinity, ease: 'easeInOut' }}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-canvas text-ink-faint"
            >
              {item % 2 ? <Sparkles size={14} /> : <Orbit size={14} />}
            </motion.span>
          ))}
        </div>

        <div className="relative flex h-[72%] items-center justify-center">
          <div className="absolute inset-y-0 left-1/2 w-px bg-gradient-to-b from-transparent via-accent/35 to-transparent" />
          <motion.div
            animate={{ scale: [1, 1.03, 1] }}
            transition={{ duration: 5, repeat: Infinity }}
            className="relative z-10 flex h-28 w-28 flex-col items-center justify-center rounded-full border border-accent/40 bg-canvas sm:h-36 sm:w-36"
          >
            <Waypoints size={23} className="text-accent" />
            <span className="mt-2 text-center font-heading text-[10px] font-semibold leading-4 sm:text-xs">
              Organizational
              <br />
              layer
            </span>
          </motion.div>
        </div>

        <div className="relative flex h-[78%] items-center justify-center">
          <div className="absolute h-[78%] w-[78%] rounded-full border border-dashed border-border-strong" />
          <div className="absolute left-1/2 top-1/2 h-px w-[85%] -translate-x-1/2 bg-accent/20" />
          <div className="absolute left-1/2 top-1/2 h-[85%] w-px -translate-y-1/2 bg-accent/20" />
          {[
            'left-0 top-1/2 -translate-y-1/2',
            'right-0 top-1/2 -translate-y-1/2',
            'left-1/2 top-0 -translate-x-1/2',
            'bottom-0 left-1/2 -translate-x-1/2',
          ].map((position, index) => (
            <motion.span
              key={position}
              animate={{ y: [0, index % 2 ? 3 : -3, 0] }}
              transition={{ duration: 6 + index, repeat: Infinity }}
              className={`absolute ${position} flex h-10 w-10 items-center justify-center rounded-full border border-accent/25 bg-canvas text-accent`}
            >
              {index < 2 ? <CircleUserRound size={15} /> : <UsersRound size={15} />}
            </motion.span>
          ))}
          <Network size={25} className="relative z-10 text-accent" />
        </div>
      </div>
      <div className="absolute bottom-5 left-5 right-5 flex justify-between text-[9px] uppercase tracking-[0.15em] text-ink-faint">
        <span>Isolated intelligence</span>
        <span>Organized intelligence</span>
      </div>
    </motion.div>
  );
}

export default function AboutPage() {
  return (
    <>
      <section className="relative flex min-h-[calc(100vh-5rem)] items-center overflow-hidden py-16 lg:min-h-[calc(100vh-6rem)] lg:py-20">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_72%_42%,rgba(53,106,230,0.09),transparent_30%)]" aria-hidden="true" />
        <Container className="relative grid items-center gap-14 lg:grid-cols-[1.04fr_0.96fr]">
          <Reveal className="max-w-3xl">
            <p className="eyebrow">About Eighty4Labs</p>
            <h1 className="display-title mt-6">
              Building AI that understands how{' '}
              <span className="text-accent">organizations work</span>
            </h1>
            <p className="body-large mt-7 max-w-2xl">
              Eighty4Labs was founded around a simple belief: AI becomes truly valuable when
              it understands responsibility, authority, collaboration, organizational context,
              and human accountability—not only prompts.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="#problem" className="w-full sm:w-auto">
                Why We Exist
              </ButtonLink>
              <ButtonLink href="/platform" variant="secondary" className="w-full sm:w-auto">
                Explore the Platform
              </ButtonLink>
            </div>
          </Reveal>
          <AboutHeroVisual />
        </Container>
      </section>

      <Section id="problem" className="border-t border-border bg-surface">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <SectionIntro
            eyebrow="The problem"
            title={
              <>
                Organizations have intelligent tools,
                <br />
                but not intelligent workforces
              </>
            }
          >
            <p>
              Modern organizations rely on skilled professionals to perform large amounts of
              repetitive, analytical, documentation, coordination, and operational work.
            </p>
            <p>
              This consumes valuable time, increases costs, creates communication gaps,
              preserves knowledge in disconnected systems, and reduces the time available for
              creativity, leadership, and innovation.
            </p>
            <p>
              Although artificial intelligence has advanced rapidly, most AI solutions remain
              fragmented and task-specific. They automate individual activities but do not
              collaborate as a coordinated workforce.
            </p>
          </SectionIntro>
          <div className="grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2">
            {problems.map(([title, text, Icon], index) => (
              <Reveal key={title} delay={(index % 2) * 0.05}>
                <article className="min-h-52 bg-canvas p-6 sm:p-7">
                  <Icon size={19} className="text-accent" strokeWidth={1.45} />
                  <h3 className="mt-6 font-heading text-lg font-semibold">{title}</h3>
                  <p className="mt-3 text-sm leading-6 text-ink-muted">{text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      <Section>
        <SectionIntro
          eyebrow="Beyond intelligence"
          title={
            <>
              Better AI models alone will not solve
              <br />
              the organizational problem
            </>
          }
        >
          <p>
            Intelligence is only one part of professional work. Organizations also depend on
            roles, responsibility, ownership, relationships, authority, governance,
            organizational memory, decision-making, and continuous learning.
          </p>
          <p>
            Without these elements, AI remains a collection of powerful but isolated tools
            rather than a trusted part of the organization.
          </p>
        </SectionIntro>
        <div className="mt-14 grid gap-5 lg:grid-cols-[0.8fr_auto_1.2fr] lg:items-center">
          <Reveal>
            <Card>
              <BrainCircuit size={22} className="text-ink-faint" />
              <h3 className="card-title mt-6">AI Intelligence Alone</h3>
              <div className="mt-6 grid grid-cols-2 gap-3">
                {['Can generate', 'Can analyze', 'Can reason', 'Can respond'].map((item) => (
                  <span key={item} className="rounded-xl border border-border bg-surface px-3 py-3 text-xs text-ink-muted">
                    {item}
                  </span>
                ))}
              </div>
            </Card>
          </Reveal>
          <ArrowRight className="mx-auto hidden text-accent lg:block" />
          <ArrowDown className="mx-auto text-accent lg:hidden" />
          <Reveal delay={0.08}>
            <Card className="border-accent/25">
              <Network size={22} className="text-accent" />
              <h3 className="card-title mt-6">A Working Organization Also Requires</h3>
              <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {['Roles', 'Responsibility', 'Memory', 'Authority', 'Collaboration', 'Accountability', 'Governance', 'Experience'].map((item) => (
                  <span key={item} className="rounded-xl border border-border bg-surface px-3 py-3 text-xs text-ink-muted">
                    {item}
                  </span>
                ))}
              </div>
            </Card>
          </Reveal>
        </div>
        <Reveal className="mt-7 text-center font-heading text-lg font-semibold sm:text-xl">
          Intelligence can complete a task. <span className="text-accent">Organization creates lasting value.</span>
        </Reveal>
      </Section>

      <Section className="bg-surface">
        <SectionIntro
          eyebrow="Our solution"
          title={
            <>
              An AI Employee Engine for
              <br />
              trusted Digital Workforces
            </>
          }
        >
          <p>
            Eighty4Labs is exploring an organizational intelligence layer that transforms AI
            capabilities into AI Employees with defined roles, responsibilities, memory,
            authority, accountability, and the ability to collaborate.
          </p>
          <p>
            These AI Employees are designed to work alongside human professionals, preserve
            organizational knowledge, execute work within assigned authority, and improve
            through validated business outcomes.
          </p>
        </SectionIntro>
        <Reveal className="mt-14" direction="scale">
          <div className="grid gap-3 md:grid-cols-[1fr_auto_1fr_auto_1fr_auto_1.2fr] md:items-center">
            {['AI Intelligence', 'Organizational Context', 'Human Governance', 'Trusted Digital Workforce'].map((item, index) => (
              <div key={item} className="contents">
                <div className={`rounded-2xl border px-5 py-7 text-center font-heading text-sm font-semibold ${index === 3 ? 'border-accent/40 bg-accent/[0.07]' : 'border-border bg-canvas'}`}>
                  {item}
                </div>
                {index < 3 ? (
                  <>
                    <span className="hidden text-center text-xl text-ink-faint md:block">{index === 2 ? '=' : '+'}</span>
                    <ArrowDown className="mx-auto text-ink-faint md:hidden" size={16} />
                  </>
                ) : null}
              </div>
            ))}
          </div>
        </Reveal>
        <Reveal className="mt-8 border-l border-accent/40 pl-5">
          <p className="font-heading text-xl font-semibold leading-relaxed">
            We are not building another AI model.
            <br />
            <span className="text-accent">We are building the organizational layer</span> that
            enables intelligence to operate responsibly inside a company.
          </p>
        </Reveal>
      </Section>

      <Section>
        <SectionIntro eyebrow="Our approach" title="Organization before automation" />
        <div className="mt-14 divide-y divide-border border-y border-border">
          {principles.map(([title, text], index) => (
            <Reveal key={title}>
              <article className="grid gap-5 py-9 md:grid-cols-[100px_0.9fr_1.1fr] md:items-center">
                <span className={`font-heading text-4xl font-bold ${index === 1 || index === 2 ? 'text-accent' : 'text-ink-faint'}`}>
                  0{index + 1}
                </span>
                <h3 className="card-title">{title}</h3>
                <p className="text-sm leading-7 text-ink-muted">{text}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section className="relative overflow-hidden border-y border-border bg-surface">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_42%,rgba(139,124,246,0.10),transparent_43%)]" aria-hidden="true" />
        <div className="relative">
          <SectionIntro
            eyebrow="Our philosophy"
            title={
              <>
                AI should amplify human intelligence,
                <br />
                never replace human responsibility.
              </>
            }
            align="center"
          >
            <p>
              We are not building autonomous organizations where AI replaces human
              accountability.
            </p>
            <p>
              We are building trusted human–AI organizations where people define the goals,
              make strategic decisions, approve critical actions, and remain accountable for
              business outcomes.
            </p>
            <p>
              AI Employees may analyze, recommend, coordinate, monitor, and execute approved
              work, but they should never exceed the authority assigned by the organization.
            </p>
          </SectionIntro>
          <div className="mt-14 grid gap-5 lg:grid-cols-3">
            {[
              ['Humans Define Direction', 'People establish goals, policies, values, priorities, and strategic decisions.', Compass],
              ['AI Supports Execution', 'AI Employees perform analytical, repetitive, and operational work within approved boundaries.', BrainCircuit],
              ['Responsibility Remains Human', 'Critical decisions and final accountability remain with responsible human professionals.', Scale],
            ].map(([title, text, Icon], index) => (
              <Reveal key={String(title)} delay={index * 0.07}>
                <Card className="h-full bg-canvas">
                  <Icon size={21} className="text-accent" strokeWidth={1.4} />
                  <h3 className="card-title mt-7">{String(title)}</h3>
                  <p className="mt-3 text-sm leading-6 text-ink-muted">{String(text)}</p>
                </Card>
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      <Section>
        <SectionIntro eyebrow="Mission and vision" title="The future we want to help create" />
        <div className="mt-14 grid gap-5 lg:grid-cols-2">
          <Reveal>
            <Card className="h-full min-h-64">
              <Lightbulb size={23} className="text-accent" />
              <p className="eyebrow mt-7 !text-[11px]">Our Vision</p>
              <h3 className="mt-4 font-heading text-2xl font-semibold leading-snug">
                To build the world’s most trusted Digital Office where human employees and AI
                Employees work together to achieve meaningful business outcomes.
              </h3>
            </Card>
          </Reveal>
          <Reveal delay={0.08}>
            <Card className="h-full min-h-64 border-accent/25">
              <Target size={23} className="text-accent" />
              <p className="eyebrow mt-7 !text-[11px]">Our Mission</p>
              <h3 className="mt-4 font-heading text-2xl font-semibold leading-snug">
                To empower organizations with intelligent AI Employees that continuously learn,
                collaborate, execute, and improve while keeping humans in control.
              </h3>
            </Card>
          </Reveal>
        </div>
        <Reveal className="mt-7 text-center text-sm leading-6 text-ink-muted">
          The vision defines the future we want to help create. The mission defines how we
          intend to move toward it.
        </Reveal>
      </Section>

      <Section className="bg-surface">
        <SectionIntro eyebrow="Where we begin" title="Starting with one focused department">
          <p>The long-term vision is broad, but the starting point is intentionally focused.</p>
          <p>
            Eighty4Labs begins with software business analysis—an area where organizations
            spend significant time understanding meetings, clarifying requirements,
            documenting decisions, and transforming business ideas into structured delivery
            plans.
          </p>
        </SectionIntro>
        <div className="mt-14 grid gap-5 lg:grid-cols-[1fr_1.2fr]">
          <Reveal>
            <Card className="h-full border-accent/30 bg-accent/[0.05]">
              <BriefcaseBusiness size={22} className="text-accent" />
              <p className="eyebrow mt-6 !text-[10px]">Initial focus</p>
              <h3 className="card-title mt-3">AI Business Analysis Department</h3>
              <div className="mt-7 space-y-3">
                {['AI Discovery Specialist', 'AI Requirements Analyst', 'AI Documentation Specialist', 'AI User Story Writer', 'AI Acceptance Criteria Specialist'].map((role) => (
                  <div key={role} className="flex items-center gap-3 rounded-xl border border-border bg-canvas px-4 py-3 text-sm text-ink-muted">
                    <CircleUserRound size={15} className="text-accent" />
                    {role}
                  </div>
                ))}
              </div>
            </Card>
          </Reveal>
          <div className="grid gap-5 sm:grid-cols-2">
            {[
              ['Possible inputs', ['Meeting transcripts', 'Voice recordings', 'Documents', 'Manual notes', 'Business ideas']],
              ['Possible outputs', ['Business Requirements', 'Functional Requirements', 'Non-Functional Requirements', 'User Stories', 'Acceptance Criteria', 'Clarification Questions', 'Initial Product Backlogs']],
            ].map(([title, list], index) => (
              <Reveal key={String(title)} delay={index * 0.07}>
                <Card className="h-full">
                  <h3 className="card-title">{String(title)}</h3>
                  <ul className="mt-6 space-y-3">
                    {(list as string[]).map((item) => (
                      <li key={item} className="flex items-start gap-3 text-sm text-ink-muted">
                        <Check size={14} className="mt-0.5 shrink-0 text-accent" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </Card>
              </Reveal>
            ))}
          </div>
        </div>
        <Reveal className="mt-7 rounded-2xl border border-border bg-canvas px-5 py-4 text-sm text-ink-muted">
          Every phase should be capable of creating customer value as a focused standalone
          business.
        </Reveal>
      </Section>

      <Section>
        <SectionIntro
          eyebrow="Our journey"
          title={
            <>
              From one AI Employee
              <br />
              to complete Digital Workforces
            </>
          }
        >
          <p>
            Software delivery is the first environment in which Eighty4Labs intends to explore
            and validate the AI Employee model.
          </p>
          <p>
            Over time, the same organizational intelligence principles may support Digital
            Workforces across other knowledge-based industries.
          </p>
        </SectionIntro>
        <ol className="relative mt-14 grid gap-4 md:grid-cols-3">
          <div className="absolute bottom-7 left-5 top-7 w-px bg-border md:bottom-auto md:left-8 md:right-8 md:top-5 md:h-px md:w-auto" aria-hidden="true" />
          {journey.map((item, index) => (
            <Reveal key={item} as="li" delay={(index % 3) * 0.04}>
              <div className={`relative h-full min-h-28 rounded-2xl border p-5 ${index === 1 ? 'border-accent/40 bg-accent/[0.065]' : 'border-border bg-surface'}`}>
                <span className={`flex h-7 w-7 items-center justify-center rounded-full border text-[10px] ${index === 1 ? 'border-accent bg-accent text-white' : 'border-border bg-canvas text-ink-faint'}`}>
                  {index + 1}
                </span>
                <p className="mt-4 text-sm font-medium">{item}</p>
                <p className="mt-2 text-[10px] uppercase tracking-[0.15em] text-ink-faint">
                  {index === 1 ? 'Initial product direction' : index === 0 ? 'Foundation' : 'Future vision'}
                </p>
              </div>
            </Reveal>
          ))}
        </ol>
        <Reveal className="mt-9">
          <p className="text-xs uppercase tracking-[0.16em] text-ink-faint">Long-term vision areas</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {['Healthcare', 'Finance', 'Legal', 'Education', 'Construction', 'Customer Service'].map((area) => (
              <span key={area} className="rounded-full border border-border bg-surface px-4 py-2 text-xs text-ink-muted">{area}</span>
            ))}
          </div>
        </Reveal>
      </Section>

      {SHOW_FOUNDER_PERSPECTIVE ? (
        <Section className="bg-surface">
          <div className="grid gap-8 lg:grid-cols-[0.72fr_1.28fr] lg:items-center">
            <Reveal direction="scale">
              {/* Replace this clearly labeled placeholder with an approved founder photograph. */}
              <div className="flex aspect-[4/5] max-h-[520px] items-center justify-center rounded-[28px] border border-dashed border-border bg-canvas">
                <div className="text-center">
                  <CircleUserRound size={42} className="mx-auto text-ink-faint" strokeWidth={1.1} />
                  <p className="mt-4 text-xs uppercase tracking-[0.16em] text-ink-faint">
                    Founder image placeholder
                  </p>
                </div>
              </div>
            </Reveal>
            <Reveal>
              <p className="eyebrow">Founder perspective</p>
              <h2 className="section-title mt-5">
                A human future,
                <br />
                strengthened by AI
              </h2>
              <MessageSquareQuote size={28} className="mt-8 text-accent" />
              <blockquote className="mt-5 font-heading text-xl font-medium leading-relaxed text-ink sm:text-2xl">
                “We believe the future of work will not be defined by humans competing with AI.
                It will be defined by organizations where humans and AI work together
                responsibly, each contributing what they do best.”
              </blockquote>
              <p className="body-large mt-7">
                Eighty4Labs began as an exploration of how AI could improve software delivery.
                That exploration gradually revealed a larger opportunity: organizations do not
                only need better AI tools. They need a trusted way to turn intelligence into
                responsible organizational capability.
              </p>
              {/* Replace only after the founder's real name and role are approved. */}
              <div className="mt-8 border-l border-accent/40 pl-4">
                <p className="font-heading font-semibold">Founder Name</p>
                <p className="mt-1 text-sm text-ink-faint">Founder, Eighty4Labs · Placeholder</p>
              </div>
            </Reveal>
          </div>
        </Section>
      ) : null}

      <section className="relative overflow-hidden border-t border-border py-24 sm:py-28 lg:py-36">
        <div className="absolute inset-0" aria-hidden="true">
          {[0, 1, 2, 3, 4].map((item) => (
            <motion.span
              key={item}
              animate={{ x: [item * -8, 0, item * -8], y: [0, item % 2 ? 5 : -5, 0] }}
              transition={{ duration: 8 + item, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute top-1/2 h-3 w-3 rounded-full border border-accent/30 bg-canvas"
              style={{ left: `${25 + item * 12}%` }}
            />
          ))}
          <div className="absolute left-1/4 right-1/4 top-1/2 h-px bg-gradient-to-r from-transparent via-accent/20 to-transparent" />
        </div>
        <Container className="relative">
          <Reveal className="mx-auto max-w-4xl text-center">
            <BookOpen size={27} className="mx-auto text-accent" strokeWidth={1.4} />
            <h2 className="section-title mt-7">
              The future of work should be
              <br className="hidden sm:block" /> intelligent, responsible, and human-led
            </h2>
            <p className="body-large mx-auto mt-6 max-w-2xl">
              Eighty4Labs is exploring how trusted AI Employees can help organizations preserve
              knowledge, improve execution, and evolve continuously while keeping humans
              responsible for critical decisions.
            </p>
            <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
              <ButtonLink href="/platform" className="w-full sm:w-auto">Explore the Platform</ButtonLink>
              <ButtonLink href="/contact" variant="secondary" className="w-full sm:w-auto">Connect With Us</ButtonLink>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
