import type { Metadata } from 'next';
import Container from '@/components/ui/Container';
import Reveal from '@/components/ui/Reveal';

export const metadata: Metadata = {
  title: 'Privacy Policy | Eighty4Labs',
  description:
    'How Eighty4Labs handles information submitted through this website.',
  alternates: {
    canonical: '/privacy',
  },
  robots: {
    index: true,
    follow: true,
  },
};

const sections = [
  {
    title: 'Information we collect',
    body: 'We may collect the information you choose to provide through the contact form, including your name, work email, organization, role, area of interest, and message.',
  },
  {
    title: 'How contact information is used',
    body: 'Information submitted through the contact form is intended only to evaluate and respond to your inquiry, maintain relevant correspondence, and protect the integrity of the website.',
  },
  {
    title: 'Cookies and analytics',
    body: 'The website does not enable analytics unless a provider is configured. If analytics are introduced, this policy and any required consent controls should be reviewed before public activation. Essential browser storage may be used where required for website operation.',
  },
  {
    title: 'Third-party services',
    body: 'Hosting, analytics, contact delivery, or other approved service providers may process limited information on behalf of Eighty4Labs. Their use and contractual terms require confirmation before launch.',
  },
  {
    title: 'Data retention',
    body: 'Inquiry information should be retained only for as long as reasonably necessary to respond, maintain appropriate records, or meet applicable obligations. Specific retention periods require legal review.',
  },
  {
    title: 'Your rights',
    body: 'Depending on your location, you may have rights relating to access, correction, deletion, restriction, or objection. Requests will be evaluated under applicable law once the company’s final privacy process is approved.',
  },
  {
    title: 'Contact',
    body: 'Privacy questions may be directed to hello@eighty4labs.com. This address and the final legal entity details must be confirmed before public launch.',
  },
] as const;

export default function PrivacyPage() {
  return (
    <section className="py-24 sm:py-28 lg:py-[140px]">
      <Container>
        <Reveal className="max-w-[760px]">
          <p className="eyebrow">Privacy</p>
          <h1 className="display-title mt-6 !text-[44px] sm:!text-[58px]">Privacy Policy</h1>
          <p className="body-large mt-7">
            This page provides a concise overview of how information submitted through the
            Eighty4Labs website is intended to be handled.
          </p>
          <p className="mt-5 rounded-xl border border-accent/25 bg-accent/[0.05] px-4 py-3 text-sm leading-6 text-ink-muted">
            Legal review required before public launch. This policy does not replace advice
            from qualified legal counsel.
          </p>
          <p className="mt-5 text-xs uppercase tracking-[0.15em] text-ink-faint">
            Last updated: July 31, 2026
          </p>
        </Reveal>

        <div className="mt-16 max-w-[760px] divide-y divide-border border-y border-border">
          {sections.map((item, index) => (
            <Reveal key={item.title} delay={(index % 2) * 0.03}>
              <article className="py-8">
                <h2 className="font-heading text-xl font-semibold">{item.title}</h2>
                <p className="mt-4 text-sm leading-7 text-ink-muted">{item.body}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
