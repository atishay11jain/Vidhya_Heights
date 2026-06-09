'use client';

import { motion } from 'framer-motion';
import { WHY_CHOOSE_US } from '@/lib/data/school';

export default function SchoolFacilities() {
  return (
    <section className="py-20 bg-[#081640] px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-12"
        >
          <span className="inline-block text-xs font-bold uppercase tracking-widest bg-white/10 text-[#38C2F5] px-4 py-1.5 rounded-full mb-4">
            🏫 Our Facilities
          </span>
          <h2 className="font-display font-bold text-3xl md:text-4xl text-white leading-tight">
            Everything Your Child <span className="text-[#38C2F5]">Needs to Thrive</span>
          </h2>
          <p className="text-white/50 text-base mt-3 max-w-xl mx-auto">
            World-class infrastructure and resources designed to make learning safe, smart, and joyful.
          </p>
        </motion.div>

        {/* Facilities grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {WHY_CHOOSE_US.map((facility, i) => (
            <motion.div
              key={facility.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: (i % 4) * 0.08, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ scale: 1.04 }}
              className="group bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 rounded-2xl p-5 flex flex-col items-center text-center gap-3 transition-all duration-300 cursor-default"
            >
              {/* Coloured icon circle */}
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl flex-shrink-0"
                style={{ background: `linear-gradient(135deg, ${facility.fromColor}, ${facility.toColor})` }}
              >
                {facility.icon}
              </div>
              <p className="text-white font-semibold text-sm leading-snug">{facility.title}</p>
            </motion.div>
          ))}
        </div>

        {/* Bottom note */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center text-white/30 text-xs mt-10"
        >
          Recognised by MP Government · Dice Code: 23344100389
        </motion.p>

      </div>
    </section>
  );
}
