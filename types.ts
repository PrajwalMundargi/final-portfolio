
import { LucideIcon } from 'lucide-react';

export interface Skill {
  name: string;
  category: string;
  logo: string;
  level: number;
}

export interface Project {
  title: string;
  description: string;
  tech: string[];
  icon: LucideIcon;
  year: string;
  image: string;
  videoUrl?: string;
  gradient: string;
  githubUrl?: string;
  liveUrl?: string;
}

export interface Achievement {
  title: string;
  organization: string;
  description: string;
  icon: LucideIcon;
}

export interface MousePosition {
  x: number;
  y: number;
}
