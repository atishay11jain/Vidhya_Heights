import PageHero from '@/components/layout/PageHero';
import GalleryGrid from '@/components/gallery/GalleryGrid';
import CTABanner from '@/components/ui/CTABanner';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Gallery | Vidhya Heights Convent School',
  description: 'Explore photos from events, classrooms, sports days, and annual celebrations at Vidhya Heights Convent School.',
};

export default function GalleryPage() {
  return (
    <>
      <PageHero
        title="School Gallery"
        subtitle="Moments of learning, laughter, and achievement captured through the year."
        breadcrumb={[{ label: 'Home', href: '/' }, { label: 'Gallery' }]}
      />
      <GalleryGrid />
      <CTABanner title="Want to Be Part of Our Story?" subtitle="Enrol your child and create lifelong memories with us." />
    </>
  );
}
