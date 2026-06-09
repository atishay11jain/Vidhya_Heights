'use client';

import { useEffect, useRef } from 'react';
import { useInView, useMotionValue, useTransform, animate, motion } from 'framer-motion';
import type { Stat } from '@/types';

interface StatsCounterProps extends Stat {
  delay?: number;
}

export default function StatsCounter({ icon, value, suffix, label, delay = 0 }: StatsCounterProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });
  const count = useMotionValue(0);
  const rounded = useTransform(count, (v) => Math.floor(v));

  useEffect(() => {
    if (isInView) {
      const controls = animate(count, value, {
        duration: 1.6,
        delay,
        ease: 'easeOut',
      });
      return controls.stop;
    }
  }, [isInView, value, delay, count]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6, delay, ease: [0.16, 1, 0.3, 1] }}
      className="flex flex-col items-center text-center p-6"
    >
      <span className="text-4xl mb-3">{icon}</span>
      <div className="font-display font-bold text-4xl md:text-5xl text-white leading-none">
        <motion.span>{rounded}</motion.span>
        <span>{suffix}</span>
      </div>
      <p className="text-white/70 text-sm font-semibold mt-2 uppercase tracking-wide">{label}</p>
    </motion.div>
  );
}
