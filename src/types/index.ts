export interface TechItem {
  name: string;
}

export interface TechCategory {
  title: string;
  description: string;
  icon: 'circuit-board' | 'server' | 'palette';
  bottomLabel: string;
  items: TechItem[];
}

export interface Experience {
  company: string;
  role: string;
  type: 'Full-time' | 'Part-time' | 'Internship' | 'Contract' | 'Education';
  duration: string;
  location?: string;
  current?: boolean;
  /** Short line shown next to the dates on the home page, e.g. a leadership note. */
  highlight?: string;
  /** One-sentence summary shown on the home page. */
  summary?: string;
  achievements: string[];
  skills?: string[];
}

export interface Education {
  institution: string;
  degree: string;
  duration: string;
  grade: string;
}

export interface OpenSourceContribution {
  project: string;
  badge: string;
  url: string;
  description: string;
}

export interface EngineeringNote {
  id: string;
  tag: string;
  title: string;
  metric: string;
  summary: string;
  bullets: string[];
  link?: string;
  linkLabel?: string;
}

export interface LeetCodeStats {
  tier: string;
  rating: number;
  topPercentage: string;
  solved: number;
  easy: number;
  medium: number;
  hard: number;
}

export interface ProfileCard {
  platform: string;
  username: string;
  link: string;
  description: string;
  stats?: {
    label: string;
    value: string;
  }[];
}

export interface ContactInfo {
  email: string;
  location: string;
}

export interface SocialLink {
  name: string;
  url: string;
  icon: string;
}

export interface ProjectCaseStudy {
  problem: string;
  architecture: string[];
  tradeoff: string;
  outcome: string;
}

export interface Project {
  title: string;
  description: string;
  longDescription: string;
  tech: string[];
  impact?: string;
  link?: string;
  github?: string;
  image?: string;
  blueprint?: {
    metric: string;
    subtitle: string;
    flow: string[];
  };
  caseStudy?: ProjectCaseStudy;
  featured?: boolean;
}
