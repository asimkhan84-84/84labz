import type { Metadata } from 'next';
import PlatformPage from '@/components/platform/PlatformPage';

export const metadata: Metadata = {
  title: 'Solutions | AI-Powered Software Delivery',
  description:
    'Explore Eighty4Labs solutions for intelligent automation, better collaboration, and faster software delivery.',
  alternates: {
    canonical: '/platform',
  },
  openGraph: {
    title: 'Solutions | AI-Powered Software Delivery',
    description:
      'Practical AI that reduces manual work and helps software teams deliver with greater speed and consistency.',
    url: '/platform',
    images: [
      {
        url: '/og-platform.png',
        width: 1200,
        height: 630,
        alt: 'Eighty4Labs AI-powered software delivery solutions',
      },
    ],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Solutions | AI-Powered Software Delivery',
    description:
      'Intelligent automation for faster, more consistent software delivery.',
    images: ['/og-platform.png'],
  },
};

export default function Page() {
  return <PlatformPage />;
}
