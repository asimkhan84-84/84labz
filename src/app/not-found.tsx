import { Orbit, Waypoints } from 'lucide-react';
import { ButtonLink } from '@/components/ui/Button';
import Container from '@/components/ui/Container';

export default function NotFound() {
  return (
    <section className="relative flex min-h-[calc(100vh-5rem)] items-center overflow-hidden py-24">
      <div className="absolute inset-0" aria-hidden="true">
        <div className="absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-border" />
        <div className="absolute left-1/2 top-1/2 h-px w-[420px] -translate-x-1/2 bg-gradient-to-r from-transparent via-accent/20 to-transparent" />
        <span className="absolute left-[18%] top-1/2 h-3 w-3 -translate-y-1/2 rounded-full border border-accent/40 bg-canvas" />
        <span className="absolute right-[18%] top-1/2 h-3 w-3 -translate-y-1/2 rounded-full border border-accent/40 bg-canvas" />
      </div>
      <Container className="relative text-center">
        <Waypoints size={28} className="mx-auto text-accent" strokeWidth={1.4} />
        <p className="eyebrow mt-7">404 · Page not found</p>
        <h1 className="display-title mt-6">Lost in the Digital Workforce?</h1>
        <p className="body-large mx-auto mt-7 max-w-xl">
          The page you requested is not part of this organizational map.
        </p>
        <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
          <ButtonLink href="/" className="w-full sm:w-auto" icon={null}>
            Return Home
          </ButtonLink>
          <ButtonLink href="/platform" variant="secondary" className="w-full sm:w-auto">
            Explore Platform
          </ButtonLink>
        </div>
        <Orbit size={18} className="mx-auto mt-14 text-ink-faint" aria-hidden="true" />
      </Container>
    </section>
  );
}
