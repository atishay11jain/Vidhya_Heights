'use client';

import { motion } from 'framer-motion';
import SectionHeader from '@/components/ui/SectionHeader';
import { ADMISSION_STEPS } from '@/lib/data/admissions';

export default function ProcessSteps() {
  return (
    <section className="py-20 bg-[#FFFDF8] px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          badge="📋 Admission Process"
          title={<>4 Simple <span className="text-[#1352CC]">Steps to Enrol</span></>}
          subtitle="Our streamlined admission process ensures a smooth and welcoming experience for every family."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-12 relative">
          {/* Connector line (desktop only) */}
          <div className="absolute top-14 left-1/8 right-1/8 h-0.5 bg-[#DDE6F8] hidden lg:block" style={{ left: '12.5%', right: '12.5%' }} />

          {ADMISSION_STEPS.map((step, i) => (
            <motion.div
              key={step.step}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, delay: i * 0.12, ease: [0.16, 1, 0.3, 1] }}
              className="bg-white rounded-3xl p-6 shadow-card hover:shadow-card-hover transition-shadow duration-300 text-center relative"
            >
              {/* Step number */}
              <div
                className="w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-lg mx-auto mb-4 shadow-md"
                style={{ background: `linear-gradient(135deg, ${step.fromColor}, ${step.toColor})` }}
              >
                {step.step}
              </div>

              <span className="text-4xl block mb-3">{step.emoji}</span>
              <h3 className="font-display font-bold text-lg text-[#0D1B40] mb-2">{step.title}</h3>
              <p className="text-[#5A6A8A] text-sm leading-relaxed">{step.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
