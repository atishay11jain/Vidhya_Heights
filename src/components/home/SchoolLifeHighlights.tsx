'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import SectionHeader from '@/components/ui/SectionHeader';

const HIGHLIGHTS = [
  { src: '/images/independence-day.jpeg',  caption: 'Independence Day',    category: 'Festival' },
  { src: '/images/navratri-garba.jpeg',    caption: 'Navratri Garba Dance', category: 'Festival' },
  { src: '/images/christmas.jpeg',         caption: 'Christmas Celebration', category: 'Festival' },
  { src: '/images/holi-celebration.jpeg',  caption: 'Holi — Colours of Joy', category: 'Festival' },
  { src: '/images/childrens-day.jpeg',     caption: "Children's Day",        category: 'Celebration' },
  { src: '/images/ganesh-utsav.jpeg',      caption: 'Ganesh Utsav',          category: 'Festival' },
];

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const item = {
  hidden: { opacity: 0, scale: 0.92 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] } },
};

export default function SchoolLifeHighlights() {
  return (
    <section className="py-20 bg-[#E8F1FD]/30 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          badge="📸 School Life"
          title={<>A Year Full of <span className="text-[#1352CC]">Memories</span></>}
          subtitle="From Republic Day to Christmas — every month brings new celebrations, creativity, and learning at Vidhya Heights."
        />

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-12"
        >
          {HIGHLIGHTS.map((photo) => (
            <motion.div
              key={photo.src}
              variants={item}
              className="group relative aspect-[4/3] rounded-2xl overflow-hidden shadow-card hover:shadow-card-hover cursor-default"
            >
              <Image
                src={photo.src}
                alt={photo.caption}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
                sizes="(max-width: 768px) 50vw, 33vw"
              />
              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#081640]/75 via-transparent to-transparent" />
              {/* Caption */}
              <div className="absolute bottom-0 left-0 right-0 p-4">
                <span className="inline-block text-[10px] font-bold uppercase tracking-wider bg-[#E91E8C]/80 text-white px-2 py-0.5 rounded-full mb-1">
                  {photo.category}
                </span>
                <p className="text-white font-bold text-sm leading-tight">{photo.caption}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <div className="text-center mt-10">
          <Link
            href="/gallery"
            className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#1352CC] text-white rounded-full font-bold text-sm shadow-blue hover:bg-[#0D3FA3] hover:-translate-y-0.5 transition-all duration-200"
          >
            View Full Gallery <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}
