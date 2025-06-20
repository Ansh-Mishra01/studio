
import type { LucideIcon } from 'lucide-react';

export interface Category {
  id: string;
  title: string;
  emoji: string;
  description: string;
  href: string;
}

export interface CaseStudy {
  slug: string;
  title: string;
  hook: string;
  problem: string;
  solution: string;
  myRole: string;
  toolsUsed: string[];
  imageUrls: string[];
  dataAiHints?: string[];
  outcomes: string;
  learnings: string;
  review?: string;
  category?: string; // e.g., "Product Management", "UX Design"
  duration?: string; // e.g., "3 weeks", "Jan 2023 - Mar 2023"
  featured?: boolean;
  notionLink?: string;
  pitchVideoLink?: string;
  pitchDeckLink?: string;
  googleFormLink?: string;
}

export interface Tool {
  id: string;
  name: string;
  icon?: string; // Emoji or path to small icon/logo
  description: string;
  category: 'Design' | 'Development' | 'Productivity' | 'Analytics' | 'Communication';
}

export interface Certification {
  id:string;
  title: string;
  issuingBody: string;
  date: string;
  url?: string;
  emoji?: string;
}

export interface Skill {
  id: string;
  name: string;
  type: 'Hard' | 'Soft';
  level?: 'Beginner' | 'Intermediate' | 'Advanced' | 'Expert'; // Optional
  description?: string;
}

export interface Activity {
  id: string;
  title: string;
  description: string;
  date?: string;
  type: 'Curricular' | 'Extra-Curricular';
  emoji?: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  techStack: string[];
  imageUrl?: string;
  dataAiHint?: string;
  repoUrl?: string;
  liveUrl?: string;
  emoji?: string;
}

export interface TimelineEvent {
  id: string;
  year: string;
  title: string;
  description: string;
  icon?: LucideIcon;
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
}
