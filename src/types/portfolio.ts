export interface ProfileStat {
  label: string;
  value: string;
}

export interface ProfileData {
  name: string;
  shortName?: string;
  titles: string[];
  heroSubtitle: string;
  heroSummary: string;
  tagline: string;
  bio: string;
  aboutParagraphs: string[];
  avatar: string;
  recruiterStatus: string;
  availability: string;
  resumeUrl: string;
  stats: ProfileStat[];
}

export interface SkillItem {
  name: string;
  level: number;
  icon: string;
}

export interface SkillCategory {
  category: string;
  items: SkillItem[];
}

export interface ProjectItem {
  id: number;
  title: string;
  category: string;
  filterGroup: string;
  featured?: boolean;
  status?: string;
  impactMetric?: string;
  description: string;
  features?: string[];
  tech: string[];
  github: string;
  liveUrl?: string;
  apiDocsUrl?: string;
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  score: string;
  courses?: string[];
}

export interface CertificateItem {
  title: string;
  issuer: string;
  date: string;
  link: string;
  credentialId?: string;
}

export interface ResumeItem {
  id: string;
  title: string;
  description: string;
  fileName: string;
  fileUrl: string;
  date: string;
  isPrimary: boolean;
}

export interface EventImage {
  src: string;
  alt: string;
}

export interface EventItem {
  id: number;
  title: string;
  date: string;
  venue: string;
  description: string;
  images: EventImage[];
}
