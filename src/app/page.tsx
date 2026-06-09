import HeroSection from '@/components/home/HeroSection';
import StatsSection from '@/components/home/StatsSection';
import WhyChooseUs from '@/components/home/WhyChooseUs';
import ClassesOverview from '@/components/home/ClassesOverview';
import SchoolLifeHighlights from '@/components/home/SchoolLifeHighlights';
import PrincipalMessage from '@/components/home/PrincipalMessage';
import Testimonials from '@/components/home/Testimonials';
import CTABanner from '@/components/ui/CTABanner';

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <StatsSection />
      <WhyChooseUs />
      <ClassesOverview />
      <SchoolLifeHighlights />
      <PrincipalMessage />
      <Testimonials />
      <CTABanner />
    </>
  );
}
