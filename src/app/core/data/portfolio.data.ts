export interface Project {
  id: number;
  title: string;
  description: string;
  techStack: string[];
  category: 'Web App' | 'API' | 'Mobile' | 'Full Stack' | 'Backend';
  liveUrl?: string;
  repoUrl?: string;
  featured?: boolean;
  year: number;
}

export interface Skill {
  name: string;
  icon: string;
  level: number; // 1–5
}

export interface SkillCategory {
  label: string;
  skills: Skill[];
}

export const PROJECTS: Project[] = [
  {
    id: 1,
    title: 'Gasoline Inventory System',
    description: 'A full-stack inventory management platform for fuel stations. Features real-time stock tracking, sales reporting, and role-based access control.',
    techStack: ['Angular', 'Laravel', 'MySQL', 'Sanctum'],
    category: 'Full Stack',
    featured: true,
    year: 2024,
  },
  {
    id: 2,
    title: 'Enterprise HR Portal',
    description: 'A comprehensive HR management system supporting payroll processing, attendance tracking, leave management, and organizational hierarchy.',
    techStack: ['Vue.js', 'Laravel', 'PostgreSQL', 'Redis'],
    category: 'Full Stack',
    featured: true,
    year: 2023,
  },
  {
    id: 3,
    title: 'eCommerce REST API',
    description: 'Scalable headless e-commerce backend with product catalog management, order processing, payment gateway integration, and webhook support.',
    techStack: ['Laravel', 'MySQL', 'Stripe', 'Docker'],
    category: 'API',
    featured: true,
    year: 2023,
  },
  {
    id: 4,
    title: 'Real-Time Chat Platform',
    description: 'WebSocket-driven messaging platform with channels, direct messages, file sharing, and read receipts. Supports thousands of concurrent users.',
    techStack: ['Angular', 'Node.js', 'Socket.IO', 'MongoDB'],
    category: 'Full Stack',
    year: 2022,
  },
  {
    id: 5,
    title: 'School Management System',
    description: 'Comprehensive platform for academic institutions covering enrollment, grading, scheduling, and parent-teacher communication.',
    techStack: ['React', 'PHP', 'MySQL', 'Bootstrap'],
    category: 'Web App',
    year: 2021,
  },
  {
    id: 6,
    title: 'Property Listing Portal',
    description: 'Real estate platform with advanced search filters, geolocation mapping, virtual tour integrations, and mortgage calculation tools.',
    techStack: ['Laravel', 'Vue.js', 'Google Maps API', 'MySQL'],
    category: 'Full Stack',
    year: 2020,
  },
  {
    id: 7,
    title: 'Healthcare Appointment Booking',
    description: 'Patient scheduling system with doctor availability management, SMS/email reminders, and teleconsultation video call integration.',
    techStack: ['Angular', 'Laravel', 'Twilio', 'PostgreSQL'],
    category: 'Full Stack',
    year: 2022,
  },
  {
    id: 8,
    title: 'Logistics Tracking Dashboard',
    description: 'Live shipment tracking dashboard with route optimization, delivery status updates, driver management, and analytics reporting.',
    techStack: ['React', 'Node.js', 'MongoDB', 'OpenLayers'],
    category: 'Web App',
    year: 2021,
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    label: 'Frontend',
    skills: [
      { name: 'Angular',     icon: '🅰',  level: 5 },
      { name: 'React',       icon: '⚛️', level: 4 },
      { name: 'Vue.js',      icon: '💚', level: 4 },
      { name: 'TypeScript',  icon: '📘', level: 5 },
      { name: 'HTML5 / CSS3',icon: '🎨', level: 5 },
      { name: 'SCSS/Tailwind',icon: '💅', level: 5 },
    ],
  },
  {
    label: 'Backend',
    skills: [
      { name: 'Laravel',     icon: '🔴', level: 5 },
      { name: 'Node.js',     icon: '🟢', level: 4 },
      { name: 'PHP',         icon: '🐘', level: 5 },
      { name: 'REST APIs',   icon: '🔗', level: 5 },
      { name: 'MySQL',       icon: '🐬', level: 5 },
      { name: 'PostgreSQL',  icon: '🐘', level: 4 },
    ],
  },
  {
    label: 'DevOps & Tools',
    skills: [
      { name: 'Docker',      icon: '🐳', level: 4 },
      { name: 'Git / GitHub',icon: '🐙', level: 5 },
      { name: 'Linux',       icon: '🐧', level: 4 },
      { name: 'AWS',         icon: '☁️', level: 3 },
      { name: 'CI/CD',       icon: '⚙️', level: 4 },
      { name: 'Redis',       icon: '🔴', level: 3 },
    ],
  },
];

export const STATS = [
  { value: '10+', label: 'Years Experience' },
  { value: '50+', label: 'Projects Delivered' },
  { value: '15+', label: 'Happy Clients' },
  { value: '3',   label: 'Countries Worked In' },
];
