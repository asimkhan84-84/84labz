import type { Metadata } from 'next';
import HomePage from '@/components/home/HomePage';

export const metadata: Metadata = {
  title: 'Eighty4Labs | Building the Digital Workforce of Tomorrow',
  description:
    'Eighty4Labs is building an AI Employee Engine that enables humans and AI Employees to collaborate as trusted Digital Workforces under human-defined authority.',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'Eighty4Labs | Building the Digital Workforce of Tomorrow',
    description:
      'Discover the vision for trusted Digital Workforces where humans and AI Employees collaborate under human-defined authority.',
    url: '/',
    images: [
      {
        url: '/og-home.png',
        width: 1200,
        height: 630,
        alt: 'Eighty4Labs — Building the Digital Workforce of Tomorrow',
      },
    ],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Eighty4Labs | Building the Digital Workforce of Tomorrow',
    description:
      'Building an AI Employee Engine for trusted, human-led Digital Workforces.',
    images: ['/og-home.png'],
  },
};

export default function Page() {
  return <HomePage />;
}
