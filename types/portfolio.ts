// ============================================================
// Shared TypeScript interfaces for Harini P's portfolio data
// ============================================================

export interface ExperienceEntry {
  company: string;
  role: string;
  dateRange: string;
  location?: string;
  responsibilities: string[];
}

export interface ProjectEntry {
  title: string;
  category: string;
  dateRange: string;
  techBadges: string[];
  description: string;
  role: string;
  links: { label: string; href: string }[];
}

export interface SkillCategory {
  label: string;
  skills: string[];
}

export interface EducationEntry {
  institution: string;
  degree: string;
  field: string;
  grade?: string;
  honors?: string;
  dates: string;
}

export interface AwardEntry {
  name: string;
  organisation: string;
  icon?: string;
}

export interface AchievementEntry {
  title: string;
  organisation?: string;
}

export interface CertificateEntry {
  name: string;
  issuer: string;
  date: string;
}

export interface RecognitionEntry {
  platform: string;
  url: string;
  icon: string; // SVG path, emoji, or label
}

export interface LeadershipEntry {
  role: string;
  organisation: string;
  duration: string;
}
