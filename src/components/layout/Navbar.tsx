'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import Logo from '@/components/ui/Logo';
import { ButtonLink } from '@/components/ui/Button';
import Container from '@/components/ui/Container';
import { NAV_LINKS } from '@/lib/content';

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <header
      className={`sticky top-0 z-50 w-full border-b transition-[background-color,border-color,backdrop-filter,box-shadow] duration-500 ease-premium ${
        scrolled
          ? 'border-border bg-white/[0.9] shadow-soft backdrop-blur-2xl'
          : 'border-transparent bg-transparent'
      }`}
    >
      <Container className="flex h-[76px] items-center justify-between lg:h-[88px]">
        <Logo />

        <nav className="hidden items-center gap-10 md:flex" aria-label="Primary navigation">
          {NAV_LINKS.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-2 font-body text-sm font-medium transition-colors duration-300 focus-ring ${
                  isActive ? 'text-accent' : 'text-ink-muted hover:text-accent'
                }`}
              >
                {link.label}
                <span
                  className={`absolute bottom-0 left-1/2 h-px w-5 -translate-x-1/2 bg-accent transition-[transform,opacity] duration-300 ease-premium ${
                    isActive ? 'scale-x-100 opacity-100' : 'scale-x-0 opacity-0'
                  }`}
                />
              </Link>
            );
          })}
        </nav>

        <div className="hidden md:block">
          <ButtonLink href="/#vision" className="min-h-11 px-5 py-2.5" icon={null}>
            Explore Vision
          </ButtonLink>
        </div>

        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          className="flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-white text-ink transition-colors hover:border-accent/35 hover:bg-surface-soft focus-ring md:hidden"
        >
          {open ? <X size={19} /> : <Menu size={19} />}
        </button>
      </Container>

      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-x-0 top-full border-b border-border bg-white/[0.98] shadow-medium backdrop-blur-2xl md:hidden"
          >
            <Container className="flex min-h-[calc(100vh-5rem)] flex-col py-8">
              <nav className="flex flex-col" aria-label="Mobile navigation">
                {NAV_LINKS.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className={`border-b border-border py-5 font-heading text-2xl font-semibold tracking-tight transition-colors focus-ring ${
                      pathname === link.href ? 'text-accent' : 'text-ink hover:text-accent'
                    }`}
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>
              <ButtonLink
                href="/#vision"
                className="mt-auto w-full"
                icon={null}
                onClick={() => setOpen(false)}
              >
                Explore Vision
              </ButtonLink>
            </Container>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
