import Link from 'next/link';
import { Github, Linkedin, Twitter } from 'lucide-react';
import Logo from '@/components/ui/Logo';
import Container from '@/components/ui/Container';
import { FOOTER_LINKS } from '@/lib/content';

const SOCIALS = [
  { icon: Twitter, label: 'X' },
  { icon: Linkedin, label: 'LinkedIn' },
  { icon: Github, label: 'GitHub' },
];

export default function Footer() {
  return (
    <footer className="border-t border-border-inverse bg-surface-dark text-ink-inverse">
      <Container className="py-16 sm:py-20 lg:py-24">
        <div className="grid gap-14 md:grid-cols-[1.55fr_0.8fr_0.8fr] lg:gap-20">
          <div>
            <Logo className="text-ink-inverse" variant="white" />
            <p className="mt-6 max-w-sm text-sm leading-7 text-ink-inverseMuted">
              Building responsible AI solutions for faster, smarter software delivery.
            </p>
          </div>

          <div>
            <p className="eyebrow !text-[11px] !text-ink-inverseFaint">Navigation</p>
            <ul className="mt-6 space-y-4">
              {FOOTER_LINKS.navigation.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-flex min-h-6 items-center text-sm text-ink-inverseMuted transition-colors duration-300 hover:text-accent-secondaryHover focus-ring"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/privacy"
                  className="inline-flex min-h-6 items-center text-sm text-ink-inverseMuted transition-colors duration-300 hover:text-accent-secondaryHover focus-ring"
                >
                  Privacy
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="eyebrow !text-[11px] !text-ink-inverseFaint">Connect</p>
            <div className="mt-6 flex gap-2.5">
              {SOCIALS.map(({ icon: Icon, label }) => (
                <span
                  key={label}
                  aria-label={`${label} placeholder`}
                  role="img"
                  className="flex h-11 w-11 items-center justify-center rounded-xl border border-border-inverse text-ink-inverseMuted transition-colors duration-300 hover:border-accent-secondaryHover hover:text-accent-secondaryHover"
                >
                  <Icon size={16} strokeWidth={1.7} />
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-16 border-t border-border-inverse pt-8 text-xs tracking-[0.02em] text-ink-inverseFaint">
          © 2026 Eighty4Labs. All rights reserved.
        </div>
      </Container>
    </footer>
  );
}
