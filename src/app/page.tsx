import type { Metadata } from 'next';
import HomePage from '@/components/home/HomePage';

export const metadata: Metadata = {
  title: 'Eighty4Labs | AI-Powered Software Delivery',
  description:
    'Eighty4Labs develops responsible AI solutions that reduce repetitive work and help software teams deliver faster.',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'Eighty4Labs | AI-Powered Software Delivery',
    description:
      'Discover responsible AI solutions for faster, smarter, and more efficient software delivery.',
    url: '/',
    images: [
      {
        url: '/og-home.png',
        width: 1200,
        height: 630,
        alt: 'Eighty4Labs AI-powered software delivery',
      },
    ],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Eighty4Labs | AI-Powered Software Delivery',
    description:
      'Responsible AI for faster, smarter software delivery.',
    images: ['/og-home.png'],
  },
};

export default function Page() {
  return <HomePage />;
}
