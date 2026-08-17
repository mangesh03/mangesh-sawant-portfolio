export type TabType = 'home' | 'services' | 'work' | 'about' | 'contact';

export interface Project {
  id: string;
  title: string;
  category: 'Web Apps' | 'E-Commerce' | 'Dashboards' | 'Mobile UI';
  description: string;
  longDescription: string;
  client: string;
  year: string;
  role: string;
  image: string;
  gallery?: string[];
  metrics: { label: string; value: string }[];
  tags: string[];
  features: string[];
  liveUrl?: string;
  githubUrl?: string;
}

export interface Service {
  id: string;
  title: string;
  shortDesc: string;
  description: string;
  iconName: string;
  estimatedTimeline: string;
  deliverables: string[];
  technologies: string[];
  popular?: boolean;
}

export interface Advantage {
  id: string;
  title: string;
  description: string;
  iconName: string;
}

export interface ProcessStep {
  stepNumber: string;
  title: string;
  description: string;
  details?: string[];
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
  avatar: string;
  project: string;
}

export interface ExperienceItem {
  period: string;
  role: string;
  company: string;
  location: string;
  description: string;
  highlights: string[];
  technologies: string[];
}

export interface SkillCategory {
  category: string;
  skills: { name: string; level: number; experience: string }[];
}
