import type { Metadata } from 'next';
import { Space_Grotesk, Inter, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-space-grotesk',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-inter',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: '84labz — AI Solutions Lab',
  description:
    '84labz builds custom AI solutions for businesses — AI agents, workflow automation, LLM integrations, and AI-powered products. A lab that ships real AI products, not hype.',
  metadataBase: new URL('https://84labz.com'),
  openGraph: {
    title: '84labz — AI Solutions Lab',
    description:
      'AI that ships real results, not just demos. Custom AI agents, automation, and products built for production.',
    siteName: '84labz',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: '84labz — AI Solutions Lab',
    description: 'AI that ships real results, not just demos.',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable}`}>
      <body className="font-body bg-canvas text-ink antialiased">
        <div className="relative flex min-h-screen flex-col overflow-x-hidden">
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
