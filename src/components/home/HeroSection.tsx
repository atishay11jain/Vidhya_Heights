'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowRight, Star } from 'lucide-react';
import { SCHOOL_FULL_NAME, SCHOOL_TAGLINE, SCHOOL_DESCRIPTION } from '@/lib/data/school';

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.14 } },
};

const item = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.16, 1, 0.3, 1] } },
};

interface FloatingEmoji {
  emoji: string;
  top?: string;
  bottom?: string;
  left?: string;
  right?: string;
  animation: string;
  delay: string;
}

const floatingEmojis: FloatingEmoji[] = [
  { emoji: '✏️', top: '10%', left: '8%', animation: 'animate-hero-float', delay: '0s' },
  { emoji: '📚', top: '20%', right: '5%', animation: 'animate-hero-float-slow', delay: '1s' },
  { emoji: '🏆', bottom: '25%', left: '5%', animation: 'animate-hero-float', delay: '2s' },
  { emoji: '⭐', bottom: '15%', right: '8%', animation: 'animate-hero-float-slow', delay: '0.5s' },
  { emoji: '🎨', top: '50%', left: '2%', animation: 'animate-hero-float', delay: '1.5s' },
];

export default function HeroSection() {
  return (
    <section className="relative hero-bg min-h-screen flex items-center overflow-hidden pt-4 pb-16">
      {/* Background blobs */}
      <div className="absolute top-1/4 left-0 w-96 h-96 rounded-full bg-[#1B6FE8]/20 blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-0 w-80 h-80 rounded-full bg-[#E91E8C]/15 blur-3xl pointer-events-none" />

      

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left — text content */}
          <motion.div variants={container} initial="hidden" animate="visible" className="text-center lg:text-left">
            <motion.div variants={item}>
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest bg-white/15 text-white px-4 py-2 rounded-full mb-5">
                <Star size={12} className="text-yellow-300 fill-yellow-300" />
                Est. 2023 · English Medium School
              </span>
            </motion.div>

            <motion.h1
              variants={item}
              className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl text-white leading-[1.1] mb-4"
            >
              Welcome to{' '}
              <span className="grad-text">{SCHOOL_FULL_NAME}</span>
            </motion.h1>

            <motion.p variants={item} className="text-lg text-[#38C2F5] font-semibold mb-3 italic">
              &ldquo;{SCHOOL_TAGLINE}&rdquo;
            </motion.p>

            <motion.p variants={item} className="text-white/70 text-base leading-relaxed mb-8 max-w-lg mx-auto lg:mx-0">
              {SCHOOL_DESCRIPTION}
            </motion.p>

            <motion.div variants={item} className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Link
                href="/admissions"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-[#E91E8C] text-white rounded-full font-bold text-sm shadow-pink hover:bg-[#B5006E] hover:-translate-y-0.5 transition-all duration-200"
              >
                Apply for Admission <ArrowRight size={16} />
              </Link>
              <Link
                href="/about"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 border-2 border-white/40 text-white rounded-full font-bold text-sm hover:bg-white/10 transition-all duration-200"
              >
                Explore Our School
              </Link>
            </motion.div>

            {/* Mini stats */}
            <motion.div
              variants={item}
              className="flex gap-6 mt-10 pt-6 border-t border-white/15 justify-center lg:justify-start"
            >
              {[
                { value: '250+', label: 'Students' },
                { value: '20+', label: 'Teachers' },
                { value: '3+', label: 'Years' },
              ].map((s) => (
                <div key={s.label} className="text-center">
                  <p className="font-display font-bold text-2xl text-white">{s.value}</p>
                  <p className="text-white/60 text-xs">{s.label}</p>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right — school image */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.85, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="relative hidden lg:block"
          >
            {/* Glow ring */}
            <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-[#E91E8C]/30 to-[#38C2F5]/30 blur-2xl scale-110" />

            <div className="relative rounded-3xl overflow-hidden shadow-[0_30px_80px_rgba(0,0,0,.4)] border-4 border-white/10 animate-hero-float-slow">
              <Image
                src="/front.jpeg"
                alt="Vidhya Heights Convent School Building"
                width={600}
                height={450}
                className="w-full h-[420px] object-cover"
                priority
              />
              {/* Overlay badge */}
              <div className="absolute bottom-4 left-4 right-4 bg-[#081640]/80 backdrop-blur-sm rounded-2xl p-4 border border-white/10">
                <p className="text-white font-bold text-sm">🏫 {SCHOOL_FULL_NAME}</p>
                <p className="text-white/60 text-xs mt-0.5">Nursery to Class 8 · English Medium</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom wave */}
      <div className="absolute bottom-0 left-0 right-0 overflow-hidden leading-[0]">
        <svg viewBox="0 0 1440 50" preserveAspectRatio="none" className="w-full h-[35px] md:h-[50px]">
          <path d="M0,40 C360,0 1080,50 1440,20 L1440,50 L0,50 Z" fill="#FFFDF8" />
        </svg>
      </div>
    </section>
  );
}
