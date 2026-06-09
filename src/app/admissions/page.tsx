import PageHero from '@/components/layout/PageHero';
import ProcessSteps from '@/components/admissions/ProcessSteps';
import AgeCriteria from '@/components/admissions/AgeCriteria';
import AdmissionForm from '@/components/admissions/AdmissionForm';
import CTABanner from '@/components/ui/CTABanner';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Admissions | Vidhya Heights Convent School',
  description: 'Apply for admission to Vidhya Heights Convent School. Classes from Nursery to Class 8. Admissions open for 2026–27.',
};

export default function AdmissionsPage() {
  return (
    <>
      <PageHero
        title="Admissions 2026–27"
        subtitle="Begin your child's journey with us. Admissions are open for all classes from Nursery to Class 8."
        breadcrumb={[{ label: 'Home', href: '/' }, { label: 'Admissions' }]}
      />
      <ProcessSteps />
      <AgeCriteria />
      <AdmissionForm />
      <CTABanner title="Have Questions About Admissions?" subtitle="Call us or visit our campus — we are happy to help." />
    </>
  );
}
