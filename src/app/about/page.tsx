import PageHero from '@/components/layout/PageHero';
import SchoolStory from '@/components/about/SchoolStory';
import VisionMission from '@/components/about/VisionMission';
import CoreValues from '@/components/about/CoreValues';
import SchoolLifePhotos from '@/components/about/SchoolLifePhotos';
import SchoolFacilities from '@/components/about/SchoolFacilities';
import Achievements from '@/components/about/Achievements';
import PrincipalMessage from '@/components/home/PrincipalMessage';
import CTABanner from '@/components/ui/CTABanner';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About Us | Vidhya Heights Convent School',
  description: 'Learn about our school history, vision, mission, core values, and the dedicated team behind Vidhya Heights Convent School.',
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="About Our School"
        subtitle="Dedicated to nurturing curious minds and shaping confident futures, one child at a time."
        breadcrumb={[{ label: 'Home', href: '/' }, { label: 'About Us' }]}
      />
      <SchoolStory />
      <VisionMission />
      <CoreValues />
      <SchoolLifePhotos />
      <SchoolFacilities />
      <Achievements />
      <PrincipalMessage extended />
      <CTABanner />
    </>
  );
}
