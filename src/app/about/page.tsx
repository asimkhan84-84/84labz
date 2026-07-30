import type { Metadata } from 'next';
import AboutPage from '@/components/about/AboutPage';

export const metadata: Metadata = {
  title: 'About Eighty4Labs | Building Trusted Human–AI Organizations',
  description:
    'Learn why Eighty4Labs is exploring an AI Employee Engine that enables responsible Digital Workforces where humans and AI Employees collaborate under human-defined authority.',
  alternates: {
    canonical: '/about',
  },
  openGraph: {
    title: 'About Eighty4Labs | Building Trusted Human–AI Organizations',
    description:
      'Why Eighty4Labs is exploring responsible, human-led organizations strengthened by AI Employees.',
    url: '/about',
    images: [
      {
        url: '/og-about.png',
        width: 1200,
        height: 630,
        alt: 'About Eighty4Labs and trusted human–AI organizations',
      },
    ],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'About Eighty4Labs | Building Trusted Human–AI Organizations',
    description:
      'Exploring trusted Digital Workforces where humans remain responsible for critical decisions.',
    images: ['/og-about.png'],
  },
};

export default function Page() {
  return <AboutPage />;
}
