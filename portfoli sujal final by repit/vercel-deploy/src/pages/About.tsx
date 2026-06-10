import { useEffect, useRef } from 'react';
import { Code2, Brain, Cpu, Server, Sparkles, Database, Terminal, Globe, Layers, Zap } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const skills = [
  { icon: Brain, name: 'Agentic AI Systems', desc: 'OpenAI APIs, LangChain, Autonomous Agents, Tool Use' },
  { icon: Sparkles, name: 'Machine Learning', desc: 'Python, Scikit-learn, Model Training, Prompt Engineering' },
  { icon: Code2, name: 'Full Stack Development', desc: 'React, Next.js, TypeScript, Tailwind CSS' },
  { icon: Server, name: 'Backend Development', desc: 'FastAPI, Node.js, REST APIs, Authentication' },
  { icon: Database, name: 'Databases', desc: 'PostgreSQL, Supabase, SQL, Data Modeling' },
  { icon: Zap, name: 'SaaS Products', desc: 'Product Design, Billing Systems, User Management' },
  { icon: Terminal, name: 'Developer Tools', desc: 'Git, GitHub, VS Code, Cursor, Codex, Claude Code' },
  { icon: Globe, name: 'Business Automation', desc: 'Workflow Automation, Data Pipelines, Process Optimization' },
  { icon: Cpu, name: 'AI Engineering', desc: 'OpenAI Function Calling, RAG, Vector Databases, Embeddings' },
  { icon: Layers, name: 'Software Architecture', desc: 'API Design, System Design, Scalable Patterns' },
];

const experiences = [
  {
    period: '2025 — Present',
    role: 'Independent Builder',
    company: 'Sujal AI Labs',
    description: 'Building AI-powered SaaS products, automation systems, and intelligent tools. Currently focused on Agentic AI development and modern full-stack applications.',
  },
  {
    period: '2024 — 2025',
    role: 'Self-Taught Developer',
    company: 'Personal Projects',
    description: 'Built multiple real-world projects including a healthcare ERP system, AI learning assistant, and business automation dashboards while mastering Python, React, and AI development.',
  },
  {
    period: '2023 — 2024',
    role: 'Web Development Learner',
    company: 'Online Learning',
    description: 'Learned web development fundamentals, JavaScript, React, and backend development through self-study, documentation, and hands-on practice.',
  },
];

const education = [
  {
    period: '2025 — Present',
    degree: 'Grade 10 Student',
    institution: 'School, Kathmandu, Nepal',
    focus: 'Computer Science & Technology — Pursuing excellence in academics while building real-world AI products',
  },
];

const goals = [
  { period: '1 Year', goal: 'Master Python and AI Development' },
  { period: '3 Years', goal: 'Build Multiple SaaS Businesses' },
  { period: '5 Years', goal: 'Become an Advanced AI Engineer' },
  { period: '10 Years', goal: 'Lead an AI Technology Company' },
];

export default function About() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.about-reveal',
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
          },
        }
      );
    });
    return () => ctx.revert();
  }, []);

  return (
    <main ref={sectionRef} className="bg-[#1d1d1d] min-h-screen pt-24">
      {/* Hero */}
      <section className="px-6 lg:px-12 py-16 lg:py-24">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="about-reveal">
              <span className="font-mono-label text-sm text-[#ff4b1f] uppercase tracking-widest">
                About Me
              </span>
              <h1 className="font-display text-[clamp(2.5rem,6vw,5rem)] font-bold leading-none tracking-tighter text-[#fcfcfc] mt-4">
                THE PERSON BEHIND THE{' '}
                <span className="gradient-text">CODE.</span>
              </h1>
              <div className="mt-8 space-y-4 text-[#fcfcfc]/70 leading-relaxed">
                <p>
                  I am Sujal Singh, a student, builder, and aspiring AI engineer from Nepal who is
                  passionate about creating intelligent software systems, AI-powered products, and
                  modern digital solutions.
                </p>
                <p>
                  My journey into technology began not in a professional office or advanced laboratory,
                  but in a small room surrounded by books and a strong curiosity to understand how
                  technology works and how it can solve real-world problems.
                </p>
                <p>
                  Through self-learning and continuous practice, I built websites, automation tools,
                  business software systems, and AI-powered applications. Today my primary focus is
                  Agentic AI, Machine Learning, Full Stack Development, SaaS Products, and Intelligent
                  Automation Systems.
                </p>
              </div>
              <div className="mt-6 space-y-2">
                <p className="font-mono-label text-xs text-[#ff4b1f] uppercase tracking-widest">
                  Personal Motto
                </p>
                <p className="font-display text-2xl font-bold text-[#fcfcfc]">
                  Build Today. Shape Tomorrow.
                </p>
              </div>
            </div>
            <div className="about-reveal flex justify-center lg:justify-end">
              <div className="relative">
                <div className="w-64 h-64 lg:w-80 lg:h-80 overflow-hidden border-2 border-[#ff4b1f]/30 bg-[#2d2d2d] flex items-center justify-center">
                  <div className="text-center">
                    <div className="font-display text-6xl font-bold gradient-text">SS</div>
                    <div className="font-mono-label text-xs text-[#fcfcfc]/40 mt-2 uppercase tracking-wider">Sujal Singh</div>
                  </div>
                </div>
                <div className="absolute -bottom-4 -right-4 bg-[#ff4b1f] px-4 py-2">
                  <span className="font-mono-label text-xs text-white uppercase tracking-wider">
                    AI Builder
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Grid */}
      <section className="px-6 lg:px-12 py-16 bg-[#1d1d1d]">
        <div className="max-w-7xl mx-auto">
          <div className="about-reveal mb-12">
            <span className="font-mono-label text-sm text-[#ff4b1f] uppercase tracking-widest">
              What I Do
            </span>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-[#fcfcfc] mt-2">
              Skills & Expertise
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {skills.map((skill) => (
              <div
                key={skill.name}
                className="about-reveal group p-6 bg-white/5 border border-white/5 hover:border-[#ff4b1f]/30 hover:bg-white/[0.07] transition-all duration-300"
              >
                <skill.icon
                  size={24}
                  className="text-[#ff4b1f] mb-4 group-hover:scale-110 transition-transform"
                />
                <h3 className="font-display text-lg font-semibold text-[#fcfcfc] mb-1">
                  {skill.name}
                </h3>
                <p className="text-sm text-[#fcfcfc]/50">{skill.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Education */}
      <section className="px-6 lg:px-12 py-16 bg-[#e4e4e4]">
        <div className="max-w-7xl mx-auto">
          <div className="about-reveal mb-12">
            <span className="font-mono-label text-sm text-[#ff4b1f] uppercase tracking-widest">
              Learning Journey
            </span>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-[#1d1d1d] mt-2">
              Education
            </h2>
          </div>
          <div className="space-y-6">
            {education.map((edu) => (
              <div
                key={edu.degree}
                className="about-reveal p-6 bg-[#fcfcfc] border border-[#1d1d1d]/10"
              >
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2 mb-3">
                  <h3 className="font-display text-xl font-semibold text-[#1d1d1d]">
                    {edu.degree}
                  </h3>
                  <span className="font-mono-label text-xs text-[#ff4b1f] uppercase tracking-wider">
                    {edu.period}
                  </span>
                </div>
                <p className="text-[#1d1d1d]/70 font-medium">{edu.institution}</p>
                <p className="text-[#1d1d1d]/50 text-sm mt-1">{edu.focus}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Journey */}
      <section className="px-6 lg:px-12 py-16 bg-[#1d1d1d]">
        <div className="max-w-7xl mx-auto">
          <div className="about-reveal mb-12">
            <span className="font-mono-label text-sm text-[#ff4b1f] uppercase tracking-widest">
              My Journey
            </span>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-[#fcfcfc] mt-2">
              Experience
            </h2>
          </div>
          <div className="space-y-6">
            {experiences.map((exp) => (
              <div
                key={exp.role}
                className="about-reveal p-6 bg-white/5 border border-white/5 hover:border-[#ff4b1f]/20 transition-colors"
              >
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2 mb-3">
                  <h3 className="font-display text-xl font-semibold text-[#fcfcfc]">
                    {exp.role}
                  </h3>
                  <span className="font-mono-label text-xs text-[#ff4b1f] uppercase tracking-wider">
                    {exp.period}
                  </span>
                </div>
                <p className="text-[#fcfcfc]/70 font-medium">{exp.company}</p>
                <p className="text-[#fcfcfc]/50 text-sm mt-2">{exp.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Future Goals */}
      <section className="px-6 lg:px-12 py-16 bg-[#e4e4e4]">
        <div className="max-w-7xl mx-auto">
          <div className="about-reveal mb-12">
            <span className="font-mono-label text-sm text-[#ff4b1f] uppercase tracking-widest">
              Looking Ahead
            </span>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-[#1d1d1d] mt-2">
              Future Goals
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {goals.map((g) => (
              <div key={g.period} className="about-reveal p-6 bg-[#fcfcfc] border border-[#1d1d1d]/10">
                <span className="font-mono-label text-xs text-[#ff4b1f] uppercase tracking-wider">
                  {g.period}
                </span>
                <p className="font-display text-lg font-semibold text-[#1d1d1d] mt-2">
                  {g.goal}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="px-6 lg:px-12 py-16 bg-[#1d1d1d]">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { value: '10+', label: 'Projects Built' },
              { value: '20+', label: 'Technologies Learned' },
              { value: '50+', label: 'AI Experiments' },
              { value: 'Nepal', label: 'Based In' },
            ].map((stat) => (
              <div key={stat.label} className="about-reveal text-center">
                <div className="font-display text-4xl md:text-5xl font-bold gradient-text">
                  {stat.value}
                </div>
                <div className="font-mono-label text-xs text-[#fcfcfc]/50 uppercase tracking-wider mt-2">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
