'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';

export default function SchoolStory() {
  return (
    <section className="py-20 bg-[#FFFDF8] px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-14 items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="inline-block text-xs font-bold uppercase tracking-widest bg-[#E8F1FD] text-[#1352CC] px-4 py-1.5 rounded-full mb-4">
            ✦ Our Story
          </span>
          <h2 className="font-display font-bold text-3xl md:text-4xl text-[#0D1B40] mb-5 leading-tight">
            Built on a Foundation of <span className="text-[#1352CC]">Excellence & Care</span>
          </h2>
          <p className="text-[#5A6A8A] text-base leading-relaxed mb-4">
            Founded in 2023 in Mandideep, Madhya Pradesh, Vidhya Heights Convent School was born from a
            simple yet powerful vision: to bring quality English-medium education to every child — accessible,
            holistic, and truly child-centred.
          </p>
          <p className="text-[#5A6A8A] text-base leading-relaxed mb-4">
            In just a few years, we have built a warm community of 250+ students, 20+ dedicated teachers,
            and families who trust us as partners in their child&apos;s journey.
          </p>
          <p className="text-[#5A6A8A] text-base leading-relaxed mb-8">
            Our school is more than a place of learning — it is a second home where every child is known by
            name, celebrated in their strengths, and supported through every challenge.
          </p>

          <div className="grid grid-cols-3 gap-4">
            {[
              { value: '2023', label: 'Year Founded' },
              { value: '250+', label: 'Students' },
              { value: '100%', label: 'Results' },
            ].map((s) => (
              <div key={s.label} className="bg-[#E8F1FD] rounded-2xl p-4 text-center">
                <p className="font-display font-bold text-2xl text-[#1352CC]">{s.value}</p>
                <p className="text-xs text-[#5A6A8A] mt-1">{s.label}</p>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="relative"
        >
          <div className="absolute -inset-4 bg-gradient-to-br from-[#1352CC]/10 to-[#E91E8C]/10 rounded-3xl blur-2xl" />
          <div className="relative rounded-3xl overflow-hidden shadow-card-hover">
            <Image
              src="/images/opening-day.jpg"
              alt="Students on Opening Day at Vidhya Heights"
              width={600}
              height={450}
              className="w-full h-[380px] object-cover"
            />
          </div>
          {/* Floating badges */}
          <div className="absolute -bottom-4 -right-4 bg-white rounded-2xl shadow-card-hover p-4 border border-[#DDE6F8]">
            <p className="text-[#E91E8C] font-bold text-lg">🏆 3+</p>
            <p className="text-[#5A6A8A] text-xs">Years of Excellence</p>
          </div>
          <div className="absolute -top-4 -left-4 bg-white rounded-2xl shadow-card-hover p-4 border border-[#DDE6F8]">
            <p className="text-[#1352CC] font-bold text-lg">🎓 250+</p>
            <p className="text-[#5A6A8A] text-xs">Happy Students</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
