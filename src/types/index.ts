export interface PersonalInfo {
  name: string;
  title: string;
  tagline: string;
  dob: string;
  location: string;
  summary: string;
  email: string;
  phone: string;
  avatar: string;
  resumeUrl: string;
  resumeViewUrl: string;
}

export interface SocialLink {
  name: string;
  url: string;
  icon: string;
}

export interface SkillCategory {
  name: string;
  skills: string[];
}

export interface EducationEntry {
  degree: string;
  institution: string;
  logo: string;
  period: string;
  gpa?: string;
  achievements?: string[];
}

export interface ExperienceEntry {
  role: string;
  company: string;
  logo?: string;
  period: string;
  bullets: string[];
}

export interface CertificationEntry {
  name: string;
  provider: string;
  result?: string;
  date: string;
  url?: string;
  icon: string;
}
