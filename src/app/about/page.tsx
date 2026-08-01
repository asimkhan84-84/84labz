import type { Metadata } from 'next';
import AboutPage from '@/components/about/AboutPage';

export const metadata: Metadata = {
  title: 'About Eighty4Labs | Responsible AI for Software Delivery',
  description:
    'Learn why Eighty4Labs is building responsible AI solutions that simplify software delivery and reduce repetitive work.',
  alternates: {
    canonical: '/about',
  },
  openGraph: {
    title: 'About Eighty4Labs | Responsible AI for Software Delivery',
    description:
      'Why Eighty4Labs exists and the more productive, human-centered future it is working to create.',
    url: '/about',
    images: [
      {
        url: '/og-about.png',
        width: 1200,
        height: 630,
        alt: 'About Eighty4Labs and responsible AI',
      },
    ],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'About Eighty4Labs | Responsible AI for Software Delivery',
    description:
      'Building practical AI that reduces repetitive work while keeping people in control.',
    images: ['/og-about.png'],
  },
};

export default function Page() {
  return <AboutPage />;
}
