import type { Metadata } from 'next';
import { MessageSquare } from 'lucide-react';
import PageHero from '@/components/sections/PageHero';
import ContactForm from '@/components/sections/contact/ContactForm';
import ContactInfo from '@/components/sections/contact/ContactInfo';
import FAQ from '@/components/sections/contact/FAQ';

export const metadata: Metadata = {
  title: 'Contact — eighty4labs',
  description:
    'Tell eighty4labs what you\'re trying to solve. We\'ll tell you honestly whether AI is the right tool, and how fast we can ship it.',
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        eyebrowIcon={MessageSquare}
        title="Let's talk about what you're building"
        description="Whether you have a scoped project or just a hunch that AI could help — tell us about it below."
      />

      <section className="px-4 pb-20 sm:px-6 sm:pb-28">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 lg:grid-cols-[1.3fr,1fr]">
          <ContactForm />
          <ContactInfo />
        </div>
      </section>

      <FAQ />
    </>
  );
}
