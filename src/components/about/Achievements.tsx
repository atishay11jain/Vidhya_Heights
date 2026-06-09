'use client';

import { motion } from 'framer-motion';

const ACHIEVEMENTS = [
  { emoji: '🎓', value: '250+', label: 'Students Enrolled', color: '#1352CC', bg: '#E8F1FD' },
  { emoji: '📅', value: '3+', label: 'Years of Excellence', color: '#E91E8C', bg: '#FDE8F4' },
  { emoji: '🏆', value: '100%', label: 'Results', color: '#00BFA5', bg: '#E0F7FA' },
  { emoji: '👩‍🏫', value: '20+', label: 'Qualified Teachers', color: '#9C27B0', bg: '#F3E5F5' },
];

export default function Achievements() {
  return (
    <section className="py-16 bg-[#E8F1FD]/40 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
          {ACHIEVEMENTS.map((a, i) => (
            <motion.div
              key={a.label}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="bg-white rounded-2xl p-6 text-center shadow-card hover:shadow-card-hover transition-shadow duration-300"
            >
              <div
                className="w-14 h-14 rounded-2xl flex items-center justify-center text-3xl mx-auto mb-3"
                style={{ backgroundColor: a.bg }}
              >
                {a.emoji}
              </div>
              <p className="font-display font-bold text-3xl mb-1" style={{ color: a.color }}>{a.value}</p>
              <p className="text-[#5A6A8A] text-xs font-semibold uppercase tracking-wide">{a.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
