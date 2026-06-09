'use client';

import { motion } from 'framer-motion';
import SectionHeader from '@/components/ui/SectionHeader';
import { TESTIMONIALS } from '@/lib/data/testimonials';

export default function Testimonials() {
  return (
    <section className="py-20 bg-[#E8F1FD]/40 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          badge="💬 Parent Voices"
          title={<>What <span className="text-[#1352CC]">Families Say</span></>}
          subtitle="Hear from the parents who trust us with their most precious gift."
        />

        <div className="grid md:grid-cols-3 gap-6 mt-12">
          {TESTIMONIALS.map((t, i) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, delay: i * 0.12, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -5 }}
              className="bg-white rounded-2xl p-7 shadow-card hover:shadow-card-hover transition-all duration-300 relative"
            >
              {/* Quote mark */}
              <span className="absolute top-4 right-5 text-5xl font-serif text-[#E91E8C]/15 leading-none">&ldquo;</span>

              <p className="text-[#5A6A8A] text-sm leading-relaxed mb-6 relative z-10">{t.text}</p>

              <div className="flex items-center gap-3">
                <div
                  className={`w-10 h-10 rounded-full bg-gradient-to-br ${t.gradient} flex items-center justify-center text-white text-xs font-bold flex-shrink-0`}
                >
                  {t.initials}
                </div>
                <div>
                  <p className="font-bold text-sm text-[#0D1B40]">{t.authorName}</p>
                  <p className="text-xs text-[#5A6A8A]">{t.authorInfo}</p>
                </div>
              </div>

              {/* Stars */}
              <div className="flex gap-0.5 mt-4">
                {Array.from({ length: 5 }).map((_, j) => (
                  <span key={j} className="text-yellow-400 text-sm">★</span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
