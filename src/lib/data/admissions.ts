import type { AdmissionStep, AgeCriteriaRow } from '@/types';

export const ADMISSION_STEPS: AdmissionStep[] = [
  {
    step: 1,
    emoji: '📋',
    title: 'Submit Inquiry',
    description: 'Fill out the online inquiry form or visit our school office to express your interest.',
    fromColor: '#1352CC',
    toColor: '#38C2F5',
  },
  {
    step: 2,
    emoji: '🏫',
    title: 'School Visit',
    description: 'Schedule a campus visit to meet our staff, tour facilities, and understand our teaching approach.',
    fromColor: '#E91E8C',
    toColor: '#9C27B0',
  },
  {
    step: 3,
    emoji: '📁',
    title: 'Submit Documents',
    description: 'Submit the required documents along with the filled admission form and registration fee.',
    fromColor: '#00BFA5',
    toColor: '#0288D1',
  },
  {
    step: 4,
    emoji: '🎉',
    title: 'Confirmation',
    description: "Receive your child's admission confirmation letter and welcome kit for the new academic session.",
    fromColor: '#F57F17',
    toColor: '#E91E8C',
  },
];

export const AGE_CRITERIA: AgeCriteriaRow[] = [
  { className: 'Nursery', age: '2.5 – 3.5 years' },
  { className: 'LKG', age: '3.5 – 4.5 years' },
  { className: 'UKG', age: '4.5 – 5.5 years' },
  { className: 'Class 1', age: '5.5 – 6.5 years' },
  { className: 'Class 2 onwards', age: 'As per previous class completion' },
];

export const DOCUMENTS_REQUIRED = [
  'Birth Certificate (original + photocopy)',
  'Aadhar Card of child',
  'Aadhar Card of parents/guardians',
  'Passport-size photographs (4 copies)',
  'Previous school Transfer Certificate (Class 1 onwards)',
  'Previous year mark sheet / Progress Report',
  'Residential address proof',
  'Caste certificate (if applicable)',
];

export const CLASS_OPTIONS = [
  'Nursery', 'LKG', 'UKG',
  'Class 1', 'Class 2', 'Class 3', 'Class 4',
  'Class 5', 'Class 6', 'Class 7', 'Class 8',
];
