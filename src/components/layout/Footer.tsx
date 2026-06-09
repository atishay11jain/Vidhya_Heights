import Link from 'next/link';
import Image from 'next/image';
import { MapPin, Phone, Mail, Clock, Facebook, Instagram, Youtube } from 'lucide-react';
import { SCHOOL_FULL_NAME, NAV_ITEMS, CONTACT_PLACEHOLDER } from '@/lib/data/school';

export default function Footer() {
  return (
    <footer className="bg-[#081640] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand column */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <div className="relative w-11 h-11 rounded-xl overflow-hidden ring-2 ring-white/20">
                <Image src="/logo-vidhya.jpg" alt={SCHOOL_FULL_NAME} fill className="object-cover" sizes="44px" />
              </div>
              <div>
                <p className="font-display font-bold text-white text-base leading-tight">Vidhya Heights</p>
                <p className="text-[11px] text-white/60">Convent School</p>
              </div>
            </div>
            <p className="text-white/60 text-sm leading-relaxed mb-5">
              Nurturing curious minds from Nursery to Class 8 with quality education and a caring environment since 2023.
            </p>
            <div className="flex gap-3">
              {[
                { icon: Facebook, label: 'Facebook', href: 'https://www.facebook.com/people/Vidhya-Heights-Convent-School-Mandideep/61581568179519/' },
                { icon: Instagram, label: 'Instagram', href: 'https://www.instagram.com/vidhyaheights?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw%3D%3D' }
              ].map(({ icon: Icon, label, href }) =>
                href ? (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="w-8 h-8 rounded-full bg-white/10 hover:bg-[#E91E8C] flex items-center justify-center transition-colors duration-200"
                  >
                    <Icon size={15} />
                  </a>
                ) : (
                  <button
                    key={label}
                    aria-label={label}
                    className="w-8 h-8 rounded-full bg-white/10 hover:bg-[#E91E8C] flex items-center justify-center transition-colors duration-200"
                  >
                    <Icon size={15} />
                  </button>
                )
              )}
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="font-display font-bold text-sm uppercase tracking-wider text-white/80 mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-white/60 hover:text-white hover:pl-1 transition-all duration-200"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Classes */}
          <div>
            <h4 className="font-display font-bold text-sm uppercase tracking-wider text-white/80 mb-4">
              Classes Offered
            </h4>
            <div className="flex flex-wrap gap-2">
              {['Nursery', 'LKG', 'UKG', 'Class 1-2', 'Class 3-4', 'Class 5-6', 'Class 7-8'].map((cls) => (
                <span
                  key={cls}
                  className="text-xs px-2.5 py-1 rounded-full bg-white/10 text-white/70"
                >
                  {cls}
                </span>
              ))}
            </div>
            <div className="mt-6">
              <h4 className="font-display font-bold text-sm uppercase tracking-wider text-white/80 mb-3">
                Office Hours
              </h4>
              <p className="text-sm text-white/60">{CONTACT_PLACEHOLDER.hours}</p>
              {/* <p className="text-xs text-[#38C2F5] mt-1">Office: {CONTACT_PLACEHOLDER.officeHours}</p> */}
              <p className="text-xs text-white/40 mt-1">Sunday: Closed</p>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display font-bold text-sm uppercase tracking-wider text-white/80 mb-4">
              Contact Us
            </h4>
            <ul className="space-y-3">
              <li className="flex gap-3">
                <MapPin size={15} className="text-[#E91E8C] mt-0.5 flex-shrink-0" />
                <span className="text-sm text-white/60 leading-relaxed whitespace-pre-line">
                  {SCHOOL_FULL_NAME},{'\n'}{CONTACT_PLACEHOLDER.address}
                </span>
              </li>
              {CONTACT_PLACEHOLDER.phones.map((ph) => (
                <li key={ph} className="flex gap-3 items-center">
                  <Phone size={14} className="text-[#E91E8C] flex-shrink-0" />
                  <span className="text-sm text-white/60">{ph}</span>
                </li>
              ))}
              <li className="flex gap-3 items-center">
                <Mail size={14} className="text-[#E91E8C] flex-shrink-0" />
                <span className="text-sm text-white/60">{CONTACT_PLACEHOLDER.email}</span>
              </li>
              <li className="flex gap-3 items-start">
                <Clock size={14} className="text-[#E91E8C] flex-shrink-0 mt-0.5" />
                <span className="text-sm text-white/60 leading-relaxed">
                  {CONTACT_PLACEHOLDER.hours}<br />
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row justify-between items-center gap-2 text-xs text-white/40">
          <p>© {new Date().getFullYear()} {SCHOOL_FULL_NAME}. All rights reserved.</p>
          <p>Designed with ❤️ for young learners</p>
        </div>
      </div>
    </footer>
  );
}
