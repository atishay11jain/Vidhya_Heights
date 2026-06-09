'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import SectionHeader from '@/components/ui/SectionHeader';
import ClassTile from '@/components/ui/ClassTile';
import { CLASS_TILES } from '@/lib/data/classes';

export default function ClassesOverview() {
  return (
    <section className="py-20 bg-[#E8F1FD]/40 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          badge="📚 Academics"
          title={<>Classes from <span className="text-[#1352CC]">Nursery to 8</span></>}
          subtitle="A holistic curriculum for every stage of your child's growth — from playful discovery to confident scholarship."
        />

        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-11 gap-3 mt-12">
          {CLASS_TILES.map((tile, i) => (
            <motion.div
              key={tile.name}
              initial={{ opacity: 0, scale: 0.85 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.4, delay: i * 0.05, ease: [0.16, 1, 0.3, 1] }}
            >
              <ClassTile {...tile} />
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-10">
          <Link
            href="/academics"
            className="inline-flex items-center gap-2 px-8 py-3.5 bg-[#1352CC] text-white rounded-full font-bold text-sm shadow-blue hover:bg-[#081640] hover:-translate-y-0.5 transition-all duration-200"
          >
            Explore Full Curriculum →
          </Link>
        </div>
      </div>
    </section>
  );
}
