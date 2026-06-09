'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import SectionHeader from '@/components/ui/SectionHeader';
import { CO_CURRICULAR } from '@/lib/data/classes';

const ACTIVITY_PHOTOS = [
  { src: '/images/yoga-day.jpeg',          caption: 'Yoga Day' },
  { src: '/images/dance-parties.jpeg',     caption: 'Dance & Drama' },
  { src: '/images/music-day.jpeg',         caption: 'Music Day' },
  { src: '/images/science-exhibition.jpeg', caption: 'Science Exhibition' },
  { src: '/images/nature-talk.jpeg',       caption: 'Nature Talk' },
];

export default function CoCurricular() {
  return (
    <section className="py-20 bg-[#E8F1FD]/40 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          badge="🎨 Beyond Academics"
          title={<>Co-Curricular <span className="text-[#1352CC]">Activities</span></>}
          subtitle="We nurture every dimension of a child's personality through sports, arts, and enrichment activities."
        />

        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-4 mt-12">
          {CO_CURRICULAR.map((activity, i) => (
            <motion.div
              key={activity.name}
              initial={{ opacity: 0, scale: 0.85 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.4, delay: i * 0.04, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ scale: 1.08, y: -4 }}
              className="bg-white rounded-2xl p-4 text-center shadow-card hover:shadow-card-hover transition-all duration-300 cursor-default"
            >
              <span className="text-3xl block mb-2">{activity.icon}</span>
              <p className="text-[#0D1B40] text-xs font-bold leading-tight">{activity.name}</p>
            </motion.div>
          ))}
        </div>

        {/* Photo strip */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 mt-10">
          {ACTIVITY_PHOTOS.map((photo, i) => (
            <motion.div
              key={photo.src}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="group relative aspect-[4/3] rounded-2xl overflow-hidden shadow-card hover:shadow-card-hover"
            >
              <Image
                src={photo.src}
                alt={photo.caption}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#081640]/70 to-transparent" />
              <p className="absolute bottom-2 left-0 right-0 text-center text-white text-xs font-bold px-2">
                {photo.caption}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
