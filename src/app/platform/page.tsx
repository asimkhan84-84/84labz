import type { Metadata } from 'next';
import PlatformPage from '@/components/platform/PlatformPage';

export const metadata: Metadata = {
  title: 'Platform | Eighty4Labs AI Employee Engine',
  description:
    'Explore the Eighty4Labs AI Employee Engine—a conceptual platform for creating responsible AI Employees with memory, authority, collaboration, organizational context, and human governance.',
  alternates: {
    canonical: '/platform',
  },
  openGraph: {
    title: 'Platform | Eighty4Labs AI Employee Engine',
    description:
      'Explore a conceptual organizational layer for responsible AI Employees and human-led Digital Workforces.',
    url: '/platform',
    images: [
      {
        url: '/og-platform.png',
        width: 1200,
        height: 630,
        alt: 'Eighty4Labs AI Employee Engine platform',
      },
    ],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Platform | Eighty4Labs AI Employee Engine',
    description:
      'A conceptual platform for responsible AI Employees with memory, authority, collaboration, and human governance.',
    images: ['/og-platform.png'],
  },
};

export default function Page() {
  return <PlatformPage />;
}
