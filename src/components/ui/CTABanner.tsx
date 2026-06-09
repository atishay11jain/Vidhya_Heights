'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';

interface CTABannerProps {
  title?: string;
  subtitle?: string;
}

export default function CTABanner({
  title = 'Ready to Begin Your Child\'s Journey?',
  subtitle = 'Admissions are open for 2026–27. Give your child the best start in life.',
}: CTABannerProps) {
  return (
    <section className="relative overflow-hidden">
      {/* Top wave */}
      <div className="w-full overflow-hidden leading-[0]">
        <svg viewBox="0 0 1440 40" preserveAspectRatio="none" className="w-full h-[30px] md:h-[40px]">
          <path d="M0,20 C360,40 1080,0 1440,25 L1440,0 L0,0 Z" fill="#FFFDF8" />
        </svg>
      </div>

      <div className="btn-shimmer py-16 px-4">
        {/* Decorative circles */}
        <div className="absolute top-1/2 left-10 -translate-y-1/2 w-40 h-40 rounded-full bg-white/5 blur-2xl pointer-events-none" />
        <div className="absolute top-1/2 right-10 -translate-y-1/2 w-48 h-48 rounded-full bg-white/5 blur-2xl pointer-events-none" />

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl mx-auto text-center"
        >
          <p className="text-4xl mb-4">🎓</p>
          <h2 className="font-display font-bold text-3xl md:text-4xl text-white mb-3">
            {title}
          </h2>
          <p className="text-white/80 text-base md:text-lg mb-8">{subtitle}</p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/admissions"
              className="px-8 py-3.5 bg-white text-[#E91E8C] rounded-full font-bold text-sm shadow-[0_8px_28px_rgba(0,0,0,.2)] hover:shadow-[0_12px_36px_rgba(0,0,0,.3)] hover:-translate-y-0.5 transition-all duration-200"
            >
              Apply for Admission
            </Link>
            <Link
              href="/about"
              className="px-8 py-3.5 border-2 border-white/50 text-white rounded-full font-bold text-sm hover:bg-white/10 transition-all duration-200"
            >
              Learn About Us
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
