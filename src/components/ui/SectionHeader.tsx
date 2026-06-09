'use client';

import { motion } from 'framer-motion';

interface SectionHeaderProps {
  badge: string;
  title: React.ReactNode;
  subtitle?: string;
  centered?: boolean;
  badgeVariant?: 'blue' | 'pink' | 'white';
}

const badgeStyles = {
  blue: 'bg-[#E8F1FD] text-[#1352CC]',
  pink: 'bg-[#FDE8F4] text-[#E91E8C]',
  white: 'bg-white/20 text-white',
};

export default function SectionHeader({
  badge,
  title,
  subtitle,
  centered = true,
  badgeVariant = 'blue',
}: SectionHeaderProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
      className={centered ? 'text-center' : ''}
    >
      <span
        className={`inline-block text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-4 ${badgeStyles[badgeVariant]}`}
      >
        {badge}
      </span>
      <h2 className="font-display font-bold text-3xl md:text-4xl text-[#0D1B40] leading-tight mb-3">
        {title}
      </h2>
      {subtitle && (
        <p className={`text-[#5A6A8A] text-base md:text-lg leading-relaxed ${centered ? 'max-w-2xl mx-auto' : 'max-w-2xl'}`}>
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
