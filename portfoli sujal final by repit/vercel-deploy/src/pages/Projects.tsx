import { useState, useEffect, useRef } from 'react';
import { Github, ExternalLink, ArrowUpRight, Filter } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);
import { projects } from '@/data/projects';

const categories = ['All', 'Agentic AI', 'SaaS', 'Web Dev', 'Automation'];

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [filteredProjects, setFilteredProjects] = useState(projects);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (activeCategory === 'All') {
      setFilteredProjects(projects);
    } else {
      setFilteredProjects(projects.filter((p) => p.category === activeCategory));
    }
  }, [activeCategory]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.project-reveal',
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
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
  }, [filteredProjects]);

  return (
    <main ref={sectionRef} className="bg-[#1d1d1d] min-h-screen pt-24">
      <section className="px-6 lg:px-12 py-16 lg:py-24">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="project-reveal mb-12">
            <span className="font-mono-label text-sm text-[#ff4b1f] uppercase tracking-widest">
              My Work
            </span>
            <h1 className="font-display text-[clamp(2.5rem,6vw,5rem)] font-bold leading-none tracking-tighter text-[#fcfcfc] mt-4">
              PROJECTS
            </h1>
            <p className="mt-4 text-[#fcfcfc]/60 max-w-2xl">
              A collection of projects spanning Agentic AI, SaaS products, web development, and
              business automation. Each project represents a real-world problem and a learning experience.
            </p>
          </div>

          {/* Filter */}
          <div className="project-reveal flex items-center gap-4 mb-12 overflow-x-auto pb-4">
            <Filter size={16} className="text-[#ff4b1f] flex-shrink-0" />
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`font-mono-label text-xs uppercase tracking-wider px-4 py-2 border transition-all duration-300 flex-shrink-0 ${
                  activeCategory === cat
                    ? 'bg-[#ff4b1f] border-[#ff4b1f] text-white'
                    : 'bg-transparent border-white/10 text-[#fcfcfc]/60 hover:border-[#ff4b1f]/30 hover:text-[#fcfcfc]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Projects Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map((project) => (
              <div
                key={project.id}
                className="project-reveal group bg-[#fcfcfc]/5 border border-white/5 overflow-hidden hover:border-[#ff4b1f]/30 transition-all duration-500"
              >
                <div className="aspect-[3/2] overflow-hidden relative bg-[#2d2d2d] flex items-center justify-center">
                  <span className="font-mono-label text-xs text-[#fcfcfc]/20 uppercase tracking-widest">
                    {project.category}
                  </span>
                  <div className="absolute top-4 right-4">
                    <span className="font-mono-label text-[10px] uppercase tracking-wider px-2 py-1 bg-[#ff4b1f] text-white">
                      {project.category}
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex items-start justify-between mb-3">
                    <h3 className="font-display text-xl font-semibold text-[#fcfcfc] group-hover:text-[#ff4b1f] transition-colors">
                      {project.title}
                    </h3>
                    <ArrowUpRight
                      size={20}
                      className="text-[#fcfcfc]/30 group-hover:text-[#ff4b1f] transition-colors flex-shrink-0"
                    />
                  </div>
                  <p className="text-sm text-[#fcfcfc]/60 mb-4">{project.description}</p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="font-mono-label text-[10px] uppercase tracking-wider px-2 py-1 bg-white/5 text-[#fcfcfc]/50"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="flex gap-4 pt-4 border-t border-white/5">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs text-[#fcfcfc]/50 hover:text-[#ff4b1f] transition-colors"
                    >
                      <Github size={14} />
                      View Code
                    </a>
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs text-[#fcfcfc]/50 hover:text-[#ff4b1f] transition-colors"
                      >
                        <ExternalLink size={14} />
                        Live Demo
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Open Source CTA */}
          <div className="project-reveal mt-16 p-8 bg-[#fcfcfc] text-center">
            <h3 className="font-display text-2xl font-bold text-[#1d1d1d]">
              Want to see more?
            </h3>
            <p className="text-[#1d1d1d]/60 mt-2">
              Check out my GitHub for all my open-source contributions and experiments.
            </p>
            <a
              href="https://github.com/sujalsinghnp-xg"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 mt-6 px-6 py-3 bg-[#1d1d1d] text-[#fcfcfc] font-mono-label text-sm uppercase tracking-wider hover:bg-[#ff4b1f] transition-colors"
            >
              <Github size={16} />
              Visit GitHub Profile
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
