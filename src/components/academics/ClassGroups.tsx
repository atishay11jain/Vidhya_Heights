'use client';

import { motion } from 'framer-motion';
import SectionHeader from '@/components/ui/SectionHeader';
import { CLASS_GROUPS } from '@/lib/data/classes';

export default function ClassGroups() {
  return (
    <section className="py-20 bg-[#FFFDF8] px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          badge="🎓 Curriculum"
          title={<>Our <span className="text-[#1352CC]">Academic Structure</span></>}
          subtitle="A thoughtfully designed three-tier curriculum that grows with your child — from playful beginnings to confident scholarship."
        />

        <div className="grid md:grid-cols-3 gap-6 mt-12">
          {CLASS_GROUPS.map((group, i) => (
            <motion.div
              key={group.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, delay: i * 0.12, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -6 }}
              className="bg-white rounded-3xl overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-300"
            >
              <div className={`bg-gradient-to-br ${group.gradient} p-6`}>
                <span className={`text-xs font-bold px-3 py-1 rounded-full ${group.badgeColor}`}>
                  {group.badge}
                </span>
                <h3 className="font-display font-bold text-2xl text-[#0D1B40] mt-3">{group.title}</h3>
              </div>

              <div className="p-6">
                <p className="text-[#5A6A8A] text-sm leading-relaxed mb-5">{group.description}</p>

                <p className="text-xs font-bold uppercase tracking-wider text-[#0D1B40]/50 mb-3">Subjects Covered</p>
                <div className="flex flex-wrap gap-2">
                  {group.subjects.map((sub) => (
                    <span
                      key={sub}
                      className="text-xs px-3 py-1 rounded-full bg-[#E8F1FD] text-[#1352CC] font-semibold"
                    >
                      {sub}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
