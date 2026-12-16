export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  period: string;
  type: string;
  category: 'AI & LLM' | 'Data & Analytics' | 'Full-Stack Web';
  role: string;
  description: string;
  highlights: string[];
  techStack: string[];
  liveLink?: string;
  liveLabel?: string;
  githubLink?: string;
  outcomeOrImpact: string;
  badge: string;
  accentColor?: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  location: string;
  period: string;
  badge: string;
  highlights: string[];
  skillsApplied: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  score: string;
  details?: string;
  highlight?: string;
}

export interface SkillCategory {
  category: string;
  icon: string;
  description: string;
  skills: {
    name: string;
    level?: string;
    note?: string;
  }[];
}

export interface CertificationItem {
  title: string;
  issuer: string;
  category: string;
  badgeColor?: string;
  certificateUrl?: string;
}
