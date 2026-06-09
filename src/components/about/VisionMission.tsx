'use client';

import { motion } from 'framer-motion';

export default function VisionMission() {
  return (
    <section className="py-16 bg-[#E8F1FD]/40 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-6">
        {[
          {
            emoji: '🔭',
            title: 'Our Vision',
            gradient: 'from-[#1352CC] to-[#38C2F5]',
            text: 'To be a centre of academic excellence and holistic development, nurturing young minds to become responsible, compassionate, and globally aware citizens who contribute meaningfully to society.',
          },
          {
            emoji: '🎯',
            title: 'Our Mission',
            gradient: 'from-[#E91E8C] to-[#9C27B0]',
            text: 'To provide quality English-medium education through innovative teaching, a safe nurturing environment, and rich co-curricular opportunities that empower every child to discover and fulfil their highest potential.',
          },
        ].map((card, i) => (
          <motion.div
            key={card.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6, delay: i * 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="bg-white rounded-3xl overflow-hidden shadow-card hover:shadow-card-hover transition-shadow duration-300"
          >
            <div className={`h-2 bg-gradient-to-r ${card.gradient}`} />
            <div className="p-8">
              <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${card.gradient} flex items-center justify-center text-3xl mb-5`}>
                {card.emoji}
              </div>
              <h3 className="font-display font-bold text-2xl text-[#0D1B40] mb-3">{card.title}</h3>
              <p className="text-[#5A6A8A] text-base leading-relaxed">{card.text}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
