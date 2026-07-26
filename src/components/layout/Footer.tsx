import Link from 'next/link';
import { Github, Linkedin, Twitter, Mail } from 'lucide-react';
import Logo from '@/components/ui/Logo';
import { FOOTER_LINKS } from '@/lib/content';

const SOCIALS = [
  { icon: Twitter, href: 'https://x.com/eighty4labs', label: 'X (Twitter)' },
  { icon: Linkedin, href: 'https://linkedin.com/company/eighty4labs', label: 'LinkedIn' },
  { icon: Github, href: 'https://github.com/eighty4labs', label: 'GitHub' },
];

function FooterColumn({
  title,
  links,
}: {
  title: string;
  links: { label: string; href: string }[];
}) {
  return (
    <div className="flex flex-col gap-3">
      <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-ink-faint">{title}</h3>
      <ul className="flex flex-col gap-2.5">
        {links.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className="font-body text-sm text-ink-muted transition-colors hover:text-ink focus-ring"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Footer() {
  return (
    <footer className="relative border-t border-border">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="grid grid-cols-2 gap-10 sm:grid-cols-4">
          <div className="col-span-2 flex flex-col gap-4 sm:col-span-1">
            <Logo />
            <p className="max-w-[22ch] font-body text-sm leading-relaxed text-ink-muted">
              AI solutions, engineered for production.
            </p>
            <div className="flex items-center gap-2 pt-2">
              {SOCIALS.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-border text-ink-muted transition-all hover:border-border-hover hover:text-ink focus-ring"
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          <FooterColumn title="Pages" links={FOOTER_LINKS.pages} />
          <FooterColumn title="Solutions" links={FOOTER_LINKS.solutions} />
          <FooterColumn title="Company" links={FOOTER_LINKS.company} />
        </div>

        <div className="mt-14 flex flex-col-reverse items-center justify-between gap-4 border-t border-border pt-8 sm:flex-row">
          <p className="font-mono text-xs text-ink-faint">© 2026 eighty4labs. Engineered with AI.</p>
          <a
            href="mailto:hello@eighty4labs.com"
            className="flex items-center gap-2 font-mono text-xs text-ink-muted transition-colors hover:text-ink focus-ring"
          >
            <Mail size={13} />
            hello@eighty4labs.com
          </a>
        </div>
      </div>
    </footer>
  );
}
