import type { NavItem, Stat, WhyCard } from '@/types';

export const SCHOOL_NAME = 'Vidhya Heights';
export const SCHOOL_FULL_NAME = 'Vidhya Heights Convent School';
export const SCHOOL_TAGLINE = "Where Every Child's Dream Takes Flight";
export const SCHOOL_DESCRIPTION =
  'Nurturing curious minds from Nursery to Class 8 with quality English-medium education, a caring environment, and an unwavering passion for excellence.';

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', href: '/' },
  { label: 'About Us', href: '/about' },
  { label: 'Academics', href: '/academics' },
  { label: 'Admissions', href: '/admissions' },
  { label: 'Gallery', href: '/gallery' },
];

export const STATS: Stat[] = [
  { icon: '👨‍🎓', value: 250, suffix: '+', label: 'Total Students' },
  { icon: '👩‍🏫', value: 20, suffix: '+', label: 'Qualified Teachers' },
  { icon: '📅', value: 3, suffix: '+', label: 'Years of Excellence' },
  { icon: '🏆', value: 100, suffix: '%', label: 'Results' },
];

export const WHY_CHOOSE_US: WhyCard[] = [
  {
    icon: '📖',
    title: 'English Medium',
    description:
      'Complete English-medium instruction building strong language foundations from Nursery onwards — a lifelong advantage.',
    fromColor: '#1352CC',
    toColor: '#38C2F5',
    iconBgHex: '#EFF6FF',
  },
  {
    icon: '🖥️',
    title: 'Digital Smart Classes',
    description:
      'Technology-enabled smart classrooms with digital boards and interactive tools that make every lesson engaging and effective.',
    fromColor: '#E91E8C',
    toColor: '#9C27B0',
    iconBgHex: '#FDE8F4',
  },
  {
    icon: '💻',
    title: 'Computer Class',
    description:
      'Dedicated computer lab giving every student hands-on digital skills and technology literacy from an early age.',
    fromColor: '#7B1FA2',
    toColor: '#E91E8C',
    iconBgHex: '#F3E5F5',
  },
  {
    icon: '🎨',
    title: 'Co-curricular Activities',
    description:
      "Art, music, dance, sports and more — we nurture every dimension of a child's growing personality.",
    fromColor: '#F57F17',
    toColor: '#E91E8C',
    iconBgHex: '#FFF3E0',
  },
  {
    icon: '🚐',
    title: 'Van Facility',
    description:
      'Safe and reliable school van service available for students, ensuring a comfortable and secure daily commute.',
    fromColor: '#1565C0',
    toColor: '#0288D1',
    iconBgHex: '#E3F2FD',
  },
  {
    icon: '🛝',
    title: 'Kids Play Area',
    description:
      'A dedicated play area with slides and equipment where children can enjoy active, joyful play every day.',
    fromColor: '#F57F17',
    toColor: '#FFA000',
    iconBgHex: '#FFF8E1',
  },
  {
    icon: '🧼',
    title: 'Health & Hygiene',
    description:
      'Clean, hygienic facilities with a strong focus on student health, sanitation, and overall well-being.',
    fromColor: '#2E7D32',
    toColor: '#43A047',
    iconBgHex: '#E8F5E9',
  },
  {
    icon: '📹',
    title: '24×7 CCTV Surveillance',
    description:
      'Round-the-clock CCTV monitoring across the entire campus ensuring complete safety and peace of mind for parents.',
    fromColor: '#00BFA5',
    toColor: '#0288D1',
    iconBgHex: '#E0F7FA',
  },
];

export const CONTACT_PLACEHOLDER = {
  address: 'Near Jain Skill Main Chauraha, New Satlapur, Mandideep, Madhya Pradesh – 462046',
  phones: ['+91 7898867875', '+91 9317702660'],
  email: 'vidhyaheights@gmail.com',
  hours: 'Mon–Sat: 8:30 AM – 4:00 PM'
};
