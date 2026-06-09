'use client';

import { motion } from 'framer-motion';

interface PrincipalMessageProps {
  extended?: boolean;
}

export default function PrincipalMessage({ extended = false }: PrincipalMessageProps) {
  return (
    <section className="py-20 bg-[#FFFDF8] px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="rounded-3xl overflow-hidden shadow-card-hover grid md:grid-cols-5"
        >
          {/* Left — blue panel */}
          <div className="md:col-span-2 bg-gradient-to-br from-[#081640] to-[#1352CC] p-8 flex flex-col items-center justify-center text-center">
            <div className="w-20 h-20 rounded-full bg-white/20 flex items-center justify-center text-5xl mb-5">
              👩‍💼
            </div>
            <h3 className="font-display font-bold text-white text-xl mb-1">Our Principal</h3>
            <p className="text-white/60 text-sm">M.Ed. · B.Ed.</p>
            <p className="text-white/60 text-xs mt-1">20+ Years in Education</p>
            <div className="w-12 h-0.5 bg-[#E91E8C] mt-4 mb-4" />
            <p className="text-[#38C2F5] text-xs font-semibold uppercase tracking-wider">Vidhya Heights Convent School</p>
          </div>

          {/* Right — quote */}
          <div className="md:col-span-3 bg-white p-8 md:p-10 flex flex-col justify-center">
            <span className="text-6xl text-[#E91E8C]/20 font-serif leading-none mb-2">&ldquo;</span>
            <p className="text-[#0D1B40] text-base md:text-lg leading-relaxed italic mb-4">
              At Vidhya Heights, we believe every child is uniquely gifted. Our mission is not merely to
              teach subjects but to ignite a love for learning that lasts a lifetime. We create a safe,
              nurturing space where children are free to explore, question, and grow — academically,
              emotionally, and socially.
            </p>
            {extended && (
              <p className="text-[#5A6A8A] text-sm leading-relaxed mb-4">
                With experienced, dedicated teachers and a curriculum that balances rigour with creativity,
                we prepare our students not just for examinations but for life. I warmly invite you to be
                part of the Vidhya Heights family.
              </p>
            )}
            <span className="text-6xl text-[#E91E8C]/20 font-serif leading-none text-right">&rdquo;</span>
            <p className="text-[#1352CC] font-bold text-sm mt-2">— Principal, Vidhya Heights Convent School</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
