
import { Terminal, Code2, Database, Globe, Zap, Trophy, Target, Users } from 'lucide-react';
import { Skill, Project, Achievement } from './types';

export const SKILLS: Skill[] = [
  { 
    name: 'JavaScript', 
    category: 'Frontend',
    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg',
    level: 90
  },
  { 
    name: 'React.js', 
    category: 'Frontend',
    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg',
    level: 95
  },
  { 
    name: 'Next.js', 
    category: 'Frontend',
    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg',
    level: 85
  },
  { 
    name: 'Node.js', 
    category: 'Backend',
    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg',
    level: 85
  },
  { 
    name: 'Express.js', 
    category: 'Backend',
    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg',
    level: 80
  },
  { 
    name: 'MongoDB', 
    category: 'Database',
    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg',
    level: 85
  },
  { 
    name: 'Docker', 
    category: 'DevOps',
    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg',
    level: 75
  },
  { 
    name: 'npm', 
    category: 'Tools',
    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/npm/npm-original-wordmark.svg',
    level: 90
  },
  { 
    name: 'Git', 
    category: 'Tools',
    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg',
    level: 90
  },
  { 
    name: 'Go', 
    category: 'Backend',
    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/go/go-original.svg',
    level: 70
  },
  { 
    name: 'AWS', 
    category: 'DevOps',
    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-plain-wordmark.svg',
    level: 70
  },
  { 
    name: 'Prisma', 
    category: 'Database',
    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/prisma/prisma-original.svg',
    level: 80
  },
  { 
    name: 'PostgreSQL', 
    category: 'Database',
    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg',
    level: 85
  },
  { 
    name: 'C++', 
    category: 'Backend',
    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cplusplus/cplusplus-original.svg',
    level: 75
  },
  { 
    name: 'Python', 
    category: 'Backend',
    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg',
    level: 85
  },
  { 
    name: 'OpenCV', 
    category: 'Tools',
    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/opencv/opencv-original.svg',
    level: 80
  },
  { 
    name: 'Three.js', 
    category: 'Frontend',
    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/threejs/threejs-original.svg',
    level: 70
  },
  { 
    name: 'GSAP', 
    category: 'Frontend',
    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/greensock/greensock-original.svg',
    level: 75
  }
];

export const PROJECTS: Project[] = [
  {
    title: 'Code2Gether',
    description: 'A collaborative online code editor powered by WebSocket. Enabled real-time editing and secure code sharing among teammates. Docker integration ensured lightweight execution across different environments, providing a seamless sandbox for global development.',
    tech: ['Node.js', 'React.js', 'WebSocket', 'Docker'],
    icon: Terminal,
    year: '2024',
    image: 'https://lh3.googleusercontent.com/d/1OzOmzhwyv-0H6sHApUd8T6wf4xRxTJ1B',
    videoUrl: 'https://raw.githubusercontent.com/PrajwalMundargi/videos/main/code2gether-1770226106269.mp4',
    gradient: 'from-emerald-500 via-green-500 to-teal-500',
    githubUrl: 'https://github.com/PrajwalMundargi/codetogether-frontend',
    liveUrl: 'https://codetogether-frontend-ten.vercel.app/'
  },
  {
    title: 'Open Verse',
    description: 'An intelligent predictive platform designed to forecast Google Summer of Code (GSoC) organizations for upcoming cycles. By leveraging historical participation data and community trends, it provides aspiring open-source contributors with a strategic roadmap for their application journey. Built with a sophisticated full-stack architecture for real-time analysis.',
    tech: ['React', 'Flask', 'PostgreSQL', 'Node.js'],
    icon: Globe,
    year: '2024',
    image: 'https://lh3.googleusercontent.com/d/1Zr3gxlVpZ69-9TpkMRWwJVJeWrxRFawp',
    videoUrl: 'https://raw.githubusercontent.com/PrajwalMundargi/videos/main/Video%20Project%202.mp4',
    gradient: 'from-blue-500 via-indigo-500 to-purple-500',
    githubUrl: 'https://github.com/prajwalmundargi',
  },
  {
    title: 'RedBull Frontend',
    description: 'A high-performance, visually immersive RedBull website frontend built to showcase advanced 3D product visualizations. Leveraging Three.js for interactive rendering and GSAP for complex, scroll-triggered animation sequences, it delivers a high-octane digital brand experience with smooth performance and cinematic motion.',
    tech: ['Three.js', 'GSAP', 'React', 'Tailwind CSS'],
    icon: Zap,
    year: '2024',
    image: 'https://lh3.googleusercontent.com/d/1WRof1uvJLkNWKVrAsUg3jJr7t9eIBVbB',
    videoUrl: 'https://raw.githubusercontent.com/PrajwalMundargi/videos/main/red-bull-1770226633268.mp4',
    gradient: 'from-red-500 via-orange-500 to-yellow-500',
    githubUrl: 'https://github.com/prajwalmundargi',
  }
];

export const ACHIEVEMENTS: Achievement[] = [
  {
    title: 'Winner',
    organization: 'GoFr Hackathon',
    description: 'Secured the first position at the GoFr Hackathon for building an innovative tool that streamlines developer workflows.',
    icon: Trophy
  },
  {
    title: 'Finalist / Selected',
    organization: 'AMD Pervasive AI Contest',
    description: 'Selected for the contest for building an Augmented Reality GPS tracker with real-time tracking, optimized for AI edge devices.',
    icon: Target
  },
  {
    title: 'Technical Team Lead',
    organization: 'RNSIT Sports Club',
    description: 'Core member of the web and app development team. Built platforms for event registration, scheduling, and live updates used by 500+ students.',
    icon: Users
  }
];
