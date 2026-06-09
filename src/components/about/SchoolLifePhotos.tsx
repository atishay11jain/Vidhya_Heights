'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import SectionHeader from '@/components/ui/SectionHeader';

const PHOTOS = [
  {
    src: '/images/opening-day.jpg',
    alt: 'School Opening Day',
    caption: 'Opening Day 2023',
    position: 'object-center',
  },
  {
    src: '/images/classroom.jpg',
    alt: 'Students learning in classroom',
    caption: 'Everyday Learning',
    position: 'object-top',
  },
  {
    src: '/images/childrens-day.jpeg',
    alt: "Children's Day celebration",
    caption: "Children's Day",
    position: 'object-top',
  },
  {
    src: '/images/art-by-students.jpeg',
    alt: 'Students displaying their artwork',
    caption: 'Creative Arts',
    position: 'object-top',
  },
  {
    src: '/images/independence-day.jpeg',
    alt: 'Independence Day celebration',
    caption: 'Independence Day',
    position: 'object-top',
  },
  {
    src: '/images/grandparents-day-2.jpeg',
    alt: 'Grandparents Day event',
    caption: "Grandparents' Day",
    position: 'object-top',
  },
];

export default function SchoolLifePhotos() {
  return (
    <section className="py-20 bg-[#FFFDF8] px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          badge="📸 School Life"
          title={<>Moments That <span className="text-[#1352CC]">Define Us</span></>}
          subtitle="A glimpse into the joyful, vibrant everyday life at Vidhya Heights."
        />

        <div className="mt-12 grid grid-cols-2 md:grid-cols-3 gap-4">
          {PHOTOS.map((photo, i) => (
            <motion.div
              key={photo.src}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.55, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ scale: 1.02 }}
              className="group relative rounded-2xl overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-300 aspect-[4/3]"
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                className={`object-cover ${photo.position} transition-transform duration-500 group-hover:scale-105`}
                sizes="(max-width: 768px) 50vw, 33vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#081640]/70 via-transparent to-transparent" />
              <p className="absolute bottom-3 left-3 right-3 text-white text-xs font-semibold">
                {photo.caption}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
