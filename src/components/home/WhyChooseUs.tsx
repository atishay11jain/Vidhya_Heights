'use client';

import { motion } from 'framer-motion';
import SectionHeader from '@/components/ui/SectionHeader';
import { WHY_CHOOSE_US } from '@/lib/data/school';

export default function WhyChooseUs() {
  return (
    <section className="py-20 bg-[#FFFDF8] px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          badge="✦ Why Choose Us"
          title={<>Why Families Choose <span className="text-[#1352CC]">Vidhya Heights</span></>}
          subtitle="We blend academic excellence with joyful learning to raise confident, curious, and compassionate children."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
          {WHY_CHOOSE_US.map((card, i) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, delay: (i % 4) * 0.1, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -6 }}
              className="group bg-white rounded-2xl overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-300"
            >
              <div
                className="h-1.5"
                style={{ background: `linear-gradient(to right, ${card.fromColor}, ${card.toColor})` }}
              />
              <div className="p-6">
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center text-3xl mb-4"
                  style={{ backgroundColor: card.iconBgHex }}
                >
                  {card.icon}
                </div>
                <h3 className="font-display font-bold text-lg text-[#0D1B40] mb-2">{card.title}</h3>
                <p className="text-[#5A6A8A] text-sm leading-relaxed">{card.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
