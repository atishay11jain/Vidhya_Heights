import type { ClassGroup, ClassTileData, TimingRow } from '@/types';

export const CLASS_GROUPS: ClassGroup[] = [
  {
    id: 'pre-primary',
    badge: '🌱 Pre-Primary',
    emoji: '🌱',
    title: 'Nursery, LKG & UKG',
    description:
      'Play-based, activity-driven learning that builds curiosity, language, and social skills through stories, songs, crafts, and hands-on exploration.',
    subjects: ['English Phonics', 'Number Sense', 'Drawing & Craft', 'EVS', 'Rhymes & Stories', 'Hindi'],
    gradient: 'from-blue-50 to-sky-100',
    badgeColor: 'text-blue-800 bg-blue-100',
  },
  {
    id: 'lower-primary',
    badge: '📗 Lower Primary',
    emoji: '📗',
    title: 'Class 1 to Class 4',
    description:
      'Structured yet engaging learning across core subjects, developing reading fluency, mathematical thinking, and scientific curiosity.',
    subjects: ['English', 'Hindi', 'Mathematics', 'EVS / Science', 'GK', 'Computer', 'Art'],
    gradient: 'from-green-50 to-emerald-100',
    badgeColor: 'text-green-800 bg-green-100',
  },
  {
    id: 'upper-primary',
    badge: '📘 Upper Primary',
    emoji: '📘',
    title: 'Class 5 to Class 8',
    description:
      'Deeper subject knowledge building critical thinking and analytical skills, preparing students for secondary school with confidence.',
    subjects: ['English', 'Hindi', 'Mathematics', 'Science', 'Social Studies', 'Computer', 'Sanskrit', 'GK'],
    gradient: 'from-pink-50 to-rose-100',
    badgeColor: 'text-pink-800 bg-pink-100',
  },
];

export const CLASS_TILES: ClassTileData[] = [
  { name: 'Nursery', emoji: '🌱', bg: '#E3F2FD', color: '#1565C0' },
  { name: 'LKG', emoji: '🌸', bg: '#FCE4EC', color: '#C2185B' },
  { name: 'UKG', emoji: '🌼', bg: '#F3E5F5', color: '#7B1FA2' },
  { name: 'Class 1', emoji: '📗', bg: '#E8F5E9', color: '#2E7D32' },
  { name: 'Class 2', emoji: '📙', bg: '#FFF8E1', color: '#F57F17' },
  { name: 'Class 3', emoji: '📘', bg: '#E0F7FA', color: '#00695C' },
  { name: 'Class 4', emoji: '📕', bg: '#FBE9E7', color: '#BF360C' },
  { name: 'Class 5', emoji: '🔢', bg: '#E8EAF6', color: '#283593' },
  { name: 'Class 6', emoji: '🔬', bg: '#F9FBE7', color: '#558B2F' },
  { name: 'Class 7', emoji: '🌍', bg: '#E1F5FE', color: '#01579B' },
  { name: 'Class 8', emoji: '🎓', bg: '#FFF3E0', color: '#E65100' },
];

export const SCHOOL_TIMINGS: TimingRow[] = [
  { className: 'Nursery / LKG / UKG', hours: '8:30 AM – 2:00 PM', days: 'Mon – Sat', assembly: '8:30 AM' },
  { className: 'Class 1 & 2', hours: '8:30 AM – 2:00 PM', days: 'Mon – Sat', assembly: '8:30 AM' },
  { className: 'Class 3 & 4', hours: '8:30 AM – 2:00 PM', days: 'Mon – Sat', assembly: '8:30 AM' },
  { className: 'Class 5 to 8', hours: '8:30 AM – 2:00 PM', days: 'Mon – Sat', assembly: '8:30 AM' },
];

export const CO_CURRICULAR = [
  { icon: '⚽', name: 'Football' },
  { icon: '🏸', name: 'Badminton' },
  { icon: '🏃', name: 'Athletics' },
  { icon: '🎨', name: 'Drawing & Painting' },
  { icon: '🎭', name: 'Drama' },
  { icon: '🎵', name: 'Music' },
  { icon: '💃', name: 'Dance' },
  { icon: '📖', name: 'Debate' },
  { icon: '🤸', name: 'Yoga' },
  { icon: '🖥️', name: 'Computer Club' },
  { icon: '🌿', name: 'Eco Club' },
  { icon: '📸', name: 'Photography' },
];
