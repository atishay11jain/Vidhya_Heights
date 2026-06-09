'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X, Phone } from 'lucide-react';
import { NAV_ITEMS, SCHOOL_FULL_NAME, CONTACT_PLACEHOLDER } from '@/lib/data/school';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  return (
    <>
      {/* Top bar */}
      <div className="bg-[#081640] text-white text-xs py-1.5 px-4 hidden md:block">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <span className="opacity-70">Welcome to {SCHOOL_FULL_NAME}</span>
          <div className="flex items-center gap-4 opacity-80">
            <span className="flex items-center gap-1">
              <Phone size={11} />
              {CONTACT_PLACEHOLDER.phones[0]}
            </span>
            <span>{CONTACT_PLACEHOLDER.email}</span>
          </div>
        </div>
      </div>

      {/* Main nav */}
      <nav
        className={`sticky top-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-white/95 backdrop-blur shadow-[0_2px_20px_rgba(13,27,64,.12)]'
            : 'bg-white shadow-sm'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-18">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-3 flex-shrink-0">
              <div className="relative w-10 h-10 rounded-xl overflow-hidden ring-2 ring-[#1352CC]/20">
                <Image
                  src="/logo-vidhya.jpg"
                  alt={SCHOOL_FULL_NAME}
                  fill
                  className="object-cover"
                  sizes="40px"
                />
              </div>
              <div className="hidden sm:block">
                <p className="font-display font-bold text-[#0D1B40] text-base leading-tight">
                  Vidhya Heights
                </p>
                <p className="text-[10px] text-[#5A6A8A] leading-tight">Convent School</p>
              </div>
            </Link>

            {/* Desktop nav */}
            <div className="hidden lg:flex items-center gap-1">
              {NAV_ITEMS.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`px-3 py-2 rounded-lg text-sm font-semibold transition-all duration-200 ${
                      isActive
                        ? 'text-[#1352CC] bg-[#E8F1FD]'
                        : 'text-[#0D1B40] hover:text-[#1352CC] hover:bg-[#E8F1FD]'
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
              <Link
                href="/admissions"
                className="ml-3 px-5 py-2 bg-[#E91E8C] text-white rounded-full text-sm font-bold shadow-[0_4px_14px_rgba(233,30,140,.35)] hover:bg-[#B5006E] transition-all duration-200 hover:shadow-[0_6px_20px_rgba(233,30,140,.45)] hover:-translate-y-0.5"
              >
                Apply Now
              </Link>
            </div>

            {/* Mobile hamburger */}
            <button
              className="lg:hidden p-2 rounded-lg text-[#0D1B40] hover:bg-[#E8F1FD] transition-colors"
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Toggle menu"
            >
              {isOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25, ease: 'easeInOut' }}
              className="lg:hidden border-t border-[#DDE6F8] bg-white overflow-hidden"
            >
              <div className="px-4 py-3 space-y-1">
                {NAV_ITEMS.map((item) => {
                  const isActive = pathname === item.href;
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={`block px-4 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                        isActive
                          ? 'text-[#1352CC] bg-[#E8F1FD]'
                          : 'text-[#0D1B40] hover:bg-[#E8F1FD]'
                      }`}
                    >
                      {item.label}
                    </Link>
                  );
                })}
                <div className="pt-2 pb-1">
                  <Link
                    href="/admissions"
                    className="block text-center px-4 py-3 bg-[#E91E8C] text-white rounded-xl text-sm font-bold"
                  >
                    Apply for Admission
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </>
  );
}
