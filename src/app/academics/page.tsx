import PageHero from '@/components/layout/PageHero';
import ClassGroups from '@/components/academics/ClassGroups';
import CoCurricular from '@/components/academics/CoCurricular';
import SchoolTimings from '@/components/academics/SchoolTimings';
import CTABanner from '@/components/ui/CTABanner';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Academics | Vidhya Heights Convent School',
  description: 'Explore our curriculum for Nursery to Class 8, co-curricular activities, and school timings at Vidhya Heights Convent School.',
};

export default function AcademicsPage() {
  return (
    <>
      <PageHero
        title="Academics"
        subtitle="A curriculum designed to inspire curiosity, build confidence, and develop well-rounded learners."
        breadcrumb={[{ label: 'Home', href: '/' }, { label: 'Academics' }]}
      />
      <ClassGroups />
      <CoCurricular />
      <SchoolTimings />
      <CTABanner title="Ready to Join Our Academic Family?" subtitle="Admissions open for 2026–27. Classes from Nursery to Class 8." />
    </>
  );
}
