'use client';

import { motion } from 'framer-motion';
import type { ClassTileData } from '@/types';

export default function ClassTile({ name, emoji, bg, color }: ClassTileData) {
  return (
    <motion.div
      whileHover={{ y: -5, scale: 1.03 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      className="flex flex-col items-center justify-center gap-2 p-4 rounded-2xl cursor-default select-none shadow-card hover:shadow-card-hover transition-shadow duration-300"
      style={{ backgroundColor: bg }}
    >
      <span className="text-3xl">{emoji}</span>
      <span className="text-xs font-bold" style={{ color }}>
        {name}
      </span>
    </motion.div>
  );
}
