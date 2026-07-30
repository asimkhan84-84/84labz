import type { Metadata } from 'next';
import ContactPage from '@/components/contact/ContactPage';

export const metadata: Metadata = {
  title: 'Contact Eighty4Labs | Start a Conversation',
  description:
    'Contact Eighty4Labs to discuss AI Employees, Digital Workforces, partnerships, research, investment, careers, or the future of responsible human–AI collaboration.',
  alternates: {
    canonical: '/contact',
  },
  openGraph: {
    title: 'Contact Eighty4Labs | Start a Conversation',
    description:
      'Start a thoughtful conversation about responsible AI Employees and Digital Workforces.',
    url: '/contact',
    images: [
      {
        url: '/og-contact.png',
        width: 1200,
        height: 630,
        alt: 'Contact Eighty4Labs',
      },
    ],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Contact Eighty4Labs | Start a Conversation',
    description:
      'Discuss the future of responsible human–AI collaboration with Eighty4Labs.',
    images: ['/og-contact.png'],
  },
};

export default function Page() {
  return <ContactPage />;
}
