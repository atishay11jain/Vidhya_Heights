import type { Metadata } from 'next';
import { Baloo_2, Nunito } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';

const baloo = Baloo_2({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-baloo',
  display: 'swap',
});

const nunito = Nunito({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800', '900'],
  variable: '--font-nunito',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Vidhya Heights Convent School | Nursery to Class 8',
  description:
    'Vidhya Heights Convent School — nurturing curious minds from Nursery to Class 8 with quality English-medium education and a caring environment.',
  keywords: 'Vidhya Heights, Convent School, Nursery to Class 8, English Medium School, Admissions',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${baloo.variable} ${nunito.variable}`}>
      <body className="font-body bg-[#FFFDF8] text-[#0D1B40]">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
