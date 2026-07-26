import { Mail, MapPin, Clock, Github, Linkedin, Twitter } from 'lucide-react';
import Reveal from '@/components/ui/Reveal';

const INFO_ITEMS = [
  {
    icon: Mail,
    label: 'Email',
    value: 'hello@eighty4labs.com',
    href: 'mailto:hello@eighty4labs.com',
  },
  {
    icon: MapPin,
    label: 'Location',
    value: 'Remote-first, worldwide',
  },
  {
    icon: Clock,
    label: 'Response time',
    value: 'Within one business day',
  },
];

const SOCIALS = [
  { icon: Twitter, href: 'https://x.com/eighty4labs', label: 'X (Twitter)' },
  { icon: Linkedin, href: 'https://linkedin.com/company/eighty4labs', label: 'LinkedIn' },
  { icon: Github, href: 'https://github.com/eighty4labs', label: 'GitHub' },
];

export default function ContactInfo() {
  return (
    <Reveal delay={0.1} className="flex flex-col gap-4">
      <div className="rounded-2xl border border-border bg-surface/60 p-6 sm:p-8">
        <h3 className="mb-6 font-heading text-lg font-semibold tracking-tight text-ink">
          Get in touch directly
        </h3>
        <ul className="flex flex-col gap-5">
          {INFO_ITEMS.map((item) => (
            <li key={item.label} className="flex items-start gap-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-accent-violet/20 to-accent-cyan/20 ring-1 ring-inset ring-white/10">
                <item.icon size={17} className="text-accent-cyan" strokeWidth={1.75} />
              </div>
              <div className="flex flex-col gap-0.5 pt-1">
                <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-ink-faint">
                  {item.label}
                </span>
                {item.href ? (
                  <a
                    href={item.href}
                    className="font-body text-sm text-ink transition-colors hover:text-accent-cyan focus-ring"
                  >
                    {item.value}
                  </a>
                ) : (
                  <span className="font-body text-sm text-ink">{item.value}</span>
                )}
              </div>
            </li>
          ))}
        </ul>
      </div>

      <div className="rounded-2xl border border-border bg-surface/60 p-6 sm:p-8">
        <h3 className="mb-5 font-heading text-sm font-semibold tracking-tight text-ink">
          Follow along
        </h3>
        <div className="flex items-center gap-2">
          {SOCIALS.map(({ icon: Icon, href, label }) => (
            <a
              key={label}
              href={href}
              aria-label={label}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-border text-ink-muted transition-all hover:border-border-hover hover:text-ink focus-ring"
            >
              <Icon size={16} />
            </a>
          ))}
        </div>
      </div>
    </Reveal>
  );
}
