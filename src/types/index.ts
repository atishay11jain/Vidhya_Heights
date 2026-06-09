export interface NavItem {
  label: string;
  href: string;
}

export interface Stat {
  icon: string;
  value: number;
  suffix: string;
  label: string;
}

export interface WhyCard {
  icon: string;
  title: string;
  description: string;
  fromColor: string;
  toColor: string;
  iconBgHex: string;
}

export interface ClassGroup {
  id: string;
  badge: string;
  emoji: string;
  title: string;
  description: string;
  subjects: string[];
  gradient: string;
  badgeColor: string;
}

export interface ClassTileData {
  name: string;
  emoji: string;
  bg: string;
  color: string;
}

export interface TimingRow {
  className: string;
  hours: string;
  days: string;
  assembly: string;
}

export interface FacultyMember {
  id: string;
  name: string;
  subject: string;
  designation: string;
  emoji: string;
  gradient: string;
}

export interface GalleryItem {
  id: string;
  category: 'festivals' | 'arts' | 'activities' | 'celebrations';
  caption: string;
  src: string;
  color?: string;
}

export interface Testimonial {
  id: string;
  text: string;
  authorName: string;
  authorInfo: string;
  initials: string;
  gradient: string;
}

export interface AdmissionStep {
  step: number;
  emoji: string;
  title: string;
  description: string;
  fromColor: string;
  toColor: string;
}

export interface AgeCriteriaRow {
  className: string;
  age: string;
}

export interface AdmissionFormData {
  parentName: string;
  phone: string;
  email: string;
  address: string;
  childName: string;
  dob: string;
  gender: string;
  classApplying: string;
  message: string;
}
