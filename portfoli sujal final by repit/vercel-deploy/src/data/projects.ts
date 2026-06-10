export interface Project {
  id: string;
  slug: string;
  title: string;
  description: string;
  longDescription: string;
  thumbnail: string;
  images: string[];
  githubUrl: string;
  liveUrl: string;
  tags: string[];
  category: string;
  featured: boolean;
}

export const projects: Project[] = [
  {
    id: '1',
    slug: 'prabhi-multicare-erp',
    title: 'Prabhi Multicare ERP',
    description: 'Healthcare retail management and billing platform for pharmacies and medical stores.',
    longDescription: 'A comprehensive ERP system built for healthcare retail businesses. Features inventory management, patient billing, prescription tracking, supplier management, and detailed financial reports. Built with modern web technologies to streamline day-to-day pharmacy operations.',
    thumbnail: '/images/projects/prabhi-erp.jpg',
    images: ['/images/projects/prabhi-erp.jpg'],
    githubUrl: 'https://github.com/sujalsinghnp-xg',
    liveUrl: '',
    tags: ['Python', 'JavaScript', 'PostgreSQL', 'React', 'FastAPI'],
    category: 'SaaS',
    featured: true,
  },
  {
    id: '2',
    slug: 'ai-learning-assistant',
    title: 'AI Learning Assistant',
    description: 'Educational AI assistant that personalizes learning paths using OpenAI APIs and adaptive algorithms.',
    longDescription: 'An intelligent educational platform powered by OpenAI APIs and LangChain. Analyzes student performance, creates personalized study plans, generates practice questions, and provides step-by-step explanations. Features a conversational interface for asking questions and getting instant tutoring.',
    thumbnail: '/images/projects/ai-learning.jpg',
    images: ['/images/projects/ai-learning.jpg'],
    githubUrl: 'https://github.com/sujalsinghnp-xg',
    liveUrl: '',
    tags: ['Python', 'OpenAI', 'LangChain', 'React', 'TypeScript'],
    category: 'Agentic AI',
    featured: true,
  },
  {
    id: '3',
    slug: 'portfolio-website',
    title: 'Portfolio Website',
    description: 'Personal branding and project showcase platform with 3D metaball effects and GSAP animations.',
    longDescription: 'A high-performance personal portfolio built with React, TypeScript, and Three.js. Features custom WebGL metaball shader animations, GSAP scroll animations, fully responsive design, and a built-in blog system. Designed to showcase projects, skills, and writing in an immersive experience.',
    thumbnail: '/images/projects/portfolio.jpg',
    images: ['/images/projects/portfolio.jpg'],
    githubUrl: 'https://github.com/sujalsinghnp-xg',
    liveUrl: '',
    tags: ['React', 'TypeScript', 'Three.js', 'GSAP', 'Tailwind CSS'],
    category: 'Web Dev',
    featured: true,
  },
  {
    id: '4',
    slug: 'business-automation-dashboard',
    title: 'Business Automation Dashboard',
    description: 'Automated workflow management platform that reduces manual tasks through intelligent AI agents.',
    longDescription: 'A SaaS platform that uses AI agents to automate repetitive business workflows. Features drag-and-drop workflow builder, email automation, data extraction pipelines, scheduled task execution, and real-time monitoring dashboards. Integrates with common business tools via API.',
    thumbnail: '/images/projects/automation.jpg',
    images: ['/images/projects/automation.jpg'],
    githubUrl: 'https://github.com/sujalsinghnp-xg',
    liveUrl: '',
    tags: ['Python', 'Node.js', 'OpenAI', 'PostgreSQL', 'React'],
    category: 'Automation',
    featured: true,
  },
];
