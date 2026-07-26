import Hero from '@/components/sections/home/Hero';
import StatsRow from '@/components/sections/StatsRow';
import Features from '@/components/sections/home/Features';
import Process from '@/components/sections/home/Process';
import SolutionsPreview from '@/components/sections/home/SolutionsPreview';
import WhyUs from '@/components/sections/home/WhyUs';
import CTABand from '@/components/sections/CTABand';
import { HOME_STATS } from '@/lib/content';

export default function HomePage() {
  return (
    <>
      <Hero />
      <StatsRow stats={HOME_STATS} />
      <Features />
      <Process />
      <SolutionsPreview />
      <WhyUs />
      <CTABand />
    </>
  );
}
