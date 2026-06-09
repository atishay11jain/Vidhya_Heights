'use client';

import { motion } from 'framer-motion';
import SectionHeader from '@/components/ui/SectionHeader';

const VALUES = [
  { icon: '💡', title: 'Curiosity', description: 'We kindle a love for questioning, exploring, and discovering in every child.', color: '#1352CC', bg: '#E8F1FD' },
  { icon: '🤝', title: 'Integrity', description: 'Honesty, fairness, and ethical conduct form the backbone of our school culture.', color: '#E91E8C', bg: '#FDE8F4' },
  { icon: '🌱', title: 'Growth', description: 'We believe every child can grow — academically, emotionally, and socially.', color: '#00BFA5', bg: '#E0F7FA' },
  { icon: '🌏', title: 'Inclusion', description: 'Every child is welcomed, valued, and celebrated for their unique gifts.', color: '#9C27B0', bg: '#F3E5F5' },
];

export default function CoreValues() {
  return (
    <section className="py-20 bg-[#FFFDF8] px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          badge="🌟 Our Core Values"
          title={<>The Values That <span className="text-[#1352CC]">Guide Us</span></>}
          subtitle="Everything we do flows from these four foundational beliefs about children and learning."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
          {VALUES.map((v, i) => (
            <motion.div
              key={v.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -5 }}
              className="bg-white rounded-2xl p-6 shadow-card hover:shadow-card-hover transition-all duration-300 text-center"
            >
              <div
                className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl mx-auto mb-4"
                style={{ backgroundColor: v.bg }}
              >
                {v.icon}
              </div>
              <h3 className="font-display font-bold text-lg mb-2" style={{ color: v.color }}>{v.title}</h3>
              <p className="text-[#5A6A8A] text-sm leading-relaxed">{v.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
