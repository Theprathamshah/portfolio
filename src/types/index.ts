export interface Skill {
  name: string;
  /** Where it was used: concrete evidence, not a proficiency rating. */
  usedIn: string;
}

export interface SkillGroups {
  production: Skill[];
  projects: Skill[];
  practices: string[];
}

export interface Experience {
  company: string;
  role: string;
  type: 'Full-time' | 'Part-time' | 'Internship' | 'Contract' | 'Education';
  duration: string;
  location?: string;
  current?: boolean;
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

export interface ImpactMetric {
  value: string;
  label: string;
  sublabel: string;
  /** Route with the supporting detail. */
  to: string;
}

export interface PostMeta {
  /** From the file name: content/blog/<slug>.md */
  slug: string;
  title: string;
  description: string;
  /** YYYY-MM-DD */
  date: string;
  updated?: string;
  tags: string[];
  /** Drafts appear in `npm run dev` only. */
  draft: boolean;
  /** Title of a project in portfolio.ts; the post is linked from that project's case study. */
  project?: string;
  readingMinutes: number;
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
  /** production: day-job work (no public code). personal: own projects with code or a live app. */
  kind: 'production' | 'personal';
  blueprint?: {
    metric?: string;
    subtitle: string;
    flow: string[];
  };
  caseStudy?: ProjectCaseStudy;
}
