export interface TechItem {
  name: string;
  icon: string;
  category: string;
  description: string;
  proficiency: number;
}

export const techStack: TechItem[] = [
  { name: 'Python', icon: 'python', category: 'Programming', description: 'Primary language for AI/ML and backend development', proficiency: 90 },
  { name: 'JavaScript', icon: 'javascript', category: 'Programming', description: 'Full-stack web development and automation scripts', proficiency: 85 },
  { name: 'TypeScript', icon: 'typescript', category: 'Programming', description: 'Type-safe JavaScript for scalable frontend apps', proficiency: 80 },
  { name: 'React', icon: 'react', category: 'Frontend', description: 'UI library for building interactive web applications', proficiency: 82 },
  { name: 'Next.js', icon: 'nextjs', category: 'Frontend', description: 'Full-stack React framework with SSR/SSG', proficiency: 75 },
  { name: 'Tailwind CSS', icon: 'tailwind', category: 'Frontend', description: 'Utility-first CSS framework for rapid UI development', proficiency: 88 },
  { name: 'Node.js', icon: 'nodejs', category: 'Backend', description: 'Server-side JavaScript runtime for APIs and automation', proficiency: 78 },
  { name: 'FastAPI', icon: 'fastapi', category: 'Backend', description: 'Modern Python web framework for building APIs', proficiency: 82 },
  { name: 'PostgreSQL', icon: 'postgresql', category: 'Databases', description: 'Relational database for production applications', proficiency: 76 },
  { name: 'Supabase', icon: 'supabase', category: 'Databases', description: 'Open-source Firebase alternative with PostgreSQL', proficiency: 74 },
  { name: 'OpenAI APIs', icon: 'openai', category: 'AI & LLM', description: 'GPT models and embeddings for intelligent applications', proficiency: 88 },
  { name: 'LangChain', icon: 'langchain', category: 'AI & LLM', description: 'Framework for building LLM-powered applications', proficiency: 82 },
];

export const categories = ['All', 'Programming', 'Frontend', 'Backend', 'Databases', 'AI & LLM'];
