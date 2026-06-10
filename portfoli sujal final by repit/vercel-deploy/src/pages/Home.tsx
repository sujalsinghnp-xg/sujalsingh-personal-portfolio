import { useEffect, useRef } from 'react';
import { Link } from 'react-router';
import { ArrowRight, Github, ExternalLink, ArrowUpRight, BookOpen } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Metaballs from '@/components/effects/Metaballs';

gsap.registerPlugin(ScrollTrigger);
import { projects } from '@/data/projects';
import { blogPosts } from '@/data/blog';

const featuredProjects = projects.filter((p) => p.featured).slice(0, 3);
const featuredPosts = blogPosts.filter((p) => p.featured).slice(0, 3);

export default function Home() {
  const heroRef = useRef<HTMLDivElement>(null);
  const introRef = useRef<HTMLDivElement>(null);
  const projectsRef = useRef<HTMLDivElement>(null);
  const blogRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.hero-line',
        { y: 100, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, stagger: 0.15, ease: 'power3.out', delay: 0.3 }
      );

      gsap.fromTo(
        '.intro-text',
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: introRef.current,
            start: 'top 80%',
          },
        }
      );

      gsap.fromTo(
        '.project-card',
        { y: 80, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.15,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: projectsRef.current,
            start: 'top 75%',
          },
        }
      );

      gsap.fromTo(
        '.blog-card',
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.12,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: blogRef.current,
            start: 'top 75%',
          },
        }
      );

      gsap.fromTo(
        '.cta-content',
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: ctaRef.current,
            start: 'top 80%',
          },
        }
      );
    });

    return () => ctx.revert();
  }, []);

  return (
    <main className="bg-[#1d1d1d]">
      {/* Hero Section */}
      <section ref={heroRef} className="relative min-h-[100dvh] flex flex-col justify-between overflow-hidden">
        <Metaballs />

        <div className="relative z-10 flex flex-col justify-between min-h-[100dvh] px-6 lg:px-12 py-8 pt-24">
          {/* Top Status */}
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            <span className="font-mono-label text-xs text-[#fcfcfc]/70 uppercase tracking-wider">
              Currently: Building AI Agents
            </span>
          </div>

          {/* Hero Typography */}
          <div className="flex-1 flex items-center">
            <div className="overflow-hidden">
              <h1 className="font-display font-bold leading-none tracking-tighter">
                <span className="hero-line block text-[clamp(2.5rem,8vw,6rem)] text-[#fcfcfc]">
                  AGENTIC AI
                </span>
                <span className="hero-line block text-[clamp(2.5rem,8vw,6rem)] text-[#fcfcfc]">
                  BUILDER &
                </span>
                <span className="hero-line block text-[clamp(2.5rem,8vw,6rem)] gradient-text">
                  SAAS DEVELOPER
                </span>
              </h1>
            </div>
          </div>

          {/* Bottom Info */}
          <div className="flex items-end justify-between">
            <div>
              <p className="font-mono-label text-xs text-[#fcfcfc]/50">
                Sujal Singh — 2026 Portfolio
              </p>
            </div>
            <div className="flex items-center gap-8">
              <p className="font-mono-label text-xs text-[#fcfcfc]/50 hidden sm:block">
                Scroll to explore
              </p>
              <div className="flex gap-3">
                <a
                  href="https://github.com/sujalsinghnp-xg"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#fcfcfc]/50 hover:text-[#ff4b1f] transition-colors"
                >
                  <Github size={20} />
                </a>
                <a
                  href="https://linkedin.com/in/sujal-singh2066"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#fcfcfc]/50 hover:text-[#ff4b1f] transition-colors"
                >
                  <ExternalLink size={20} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Intro Statement */}
      <section ref={introRef} className="min-h-[60vh] flex items-center justify-center px-6 lg:px-12 py-24">
        <div className="max-w-5xl mx-auto">
          <p className="intro-text font-display text-[clamp(1.5rem,4vw,2.5rem)] leading-tight text-[#fcfcfc] text-balance">
            I BUILD{' '}
            <span className="text-[#ff4b1f]">INTELLIGENT AI SYSTEMS</span> THAT SOLVE
            REAL-WORLD PROBLEMS. SPECIALIZING IN{' '}
            <span className="text-[#ff4b1f]">AGENTIC AI</span>,{' '}
            <span className="text-[#ff4b1f]">SAAS PRODUCTS</span>, AND{' '}
            <span className="text-[#ff4b1f]">FULL-STACK DEVELOPMENT</span>.
          </p>
          <div className="intro-text mt-8 flex items-center gap-4">
            <Link
              to="/about"
              className="inline-flex items-center gap-2 font-mono-label text-sm text-[#fcfcfc]/70 hover:text-[#ff4b1f] transition-colors group"
            >
              Learn more about me
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </section>

      {/* Tech Stack */}
      <section className="bg-[#e4e4e4] py-24 px-6 lg:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="mb-12">
            <span className="font-mono-label text-sm text-[#ff4b1f] uppercase tracking-widest">
              My Arsenal
            </span>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {['Python', 'TypeScript', 'React', 'Next.js', 'FastAPI', 'LangChain', 'OpenAI APIs', 'PostgreSQL'].map(
              (tech) => (
                <div
                  key={tech}
                  className="group bg-[#fcfcfc] border border-[#1d1d1d]/10 p-6 hover:bg-[#1d1d1d] transition-all duration-300 cursor-default"
                >
                  <span className="font-display text-xl font-semibold text-[#1d1d1d] group-hover:text-[#fcfcfc] transition-colors">
                    {tech}
                  </span>
                </div>
              )
            )}
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section ref={projectsRef} className="py-24 px-6 lg:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-end justify-between mb-12">
            <div>
              <span className="font-mono-label text-sm text-[#ff4b1f] uppercase tracking-widest">
                Featured Work
              </span>
              <h2 className="font-display text-4xl md:text-5xl font-bold text-[#fcfcfc] mt-2">
                Projects
              </h2>
            </div>
            <Link
              to="/projects"
              className="hidden md:inline-flex items-center gap-2 font-mono-label text-sm text-[#fcfcfc]/60 hover:text-[#ff4b1f] transition-colors group"
            >
              View all
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {featuredProjects.map((project) => (
              <div
                key={project.id}
                className="project-card group relative bg-[#fcfcfc]/5 border border-white/5 overflow-hidden hover:border-[#ff4b1f]/30 transition-all duration-500"
              >
                <div className="aspect-[3/2] overflow-hidden bg-[#2d2d2d] flex items-center justify-center">
                  <span className="font-mono-label text-xs text-[#fcfcfc]/20 uppercase tracking-widest">
                    {project.category}
                  </span>
                </div>
                <div className="p-6">
                  <div className="flex items-start justify-between mb-3">
                    <h3 className="font-display text-xl font-semibold text-[#fcfcfc] group-hover:text-[#ff4b1f] transition-colors">
                      {project.title}
                    </h3>
                    <ArrowUpRight
                      size={20}
                      className="text-[#fcfcfc]/30 group-hover:text-[#ff4b1f] transition-colors"
                    />
                  </div>
                  <p className="text-sm text-[#fcfcfc]/60 mb-4 line-clamp-2">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.slice(0, 3).map((tag) => (
                      <span
                        key={tag}
                        className="font-mono-label text-[10px] uppercase tracking-wider px-2 py-1 bg-white/5 text-[#fcfcfc]/50"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="mt-4 flex gap-3">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs text-[#fcfcfc]/50 hover:text-[#ff4b1f] transition-colors"
                    >
                      <Github size={14} />
                      Repo
                    </a>
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs text-[#fcfcfc]/50 hover:text-[#ff4b1f] transition-colors"
                      >
                        <ExternalLink size={14} />
                        Live
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 text-center md:hidden">
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 font-mono-label text-sm text-[#fcfcfc]/60 hover:text-[#ff4b1f] transition-colors"
            >
              View all projects
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Blog Posts */}
      <section ref={blogRef} className="bg-[#fcfcfc] py-24 px-6 lg:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-end justify-between mb-12">
            <div>
              <span className="font-mono-label text-sm text-[#ff4b1f] uppercase tracking-widest">
                Latest Thoughts
              </span>
              <h2 className="font-display text-4xl md:text-5xl font-bold text-[#1d1d1d] mt-2">
                Blog
              </h2>
            </div>
            <Link
              to="/thoughts"
              className="hidden md:inline-flex items-center gap-2 font-mono-label text-sm text-[#1d1d1d]/60 hover:text-[#ff4b1f] transition-colors group"
            >
              Read all
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {featuredPosts.map((post) => (
              <Link
                key={post.id}
                to={`/thoughts/${post.slug}`}
                className="blog-card group block bg-[#1d1d1d]/5 border border-[#1d1d1d]/10 overflow-hidden hover:border-[#ff4b1f]/30 transition-all duration-500"
              >
                <div className="aspect-[3/2] overflow-hidden bg-[#2d2d2d] flex items-center justify-center">
                  <span className="font-mono-label text-[10px] text-[#fcfcfc]/20 uppercase tracking-widest">
                    {post.category}
                  </span>
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="font-mono-label text-[10px] uppercase tracking-wider text-[#ff4b1f]">
                      {post.category}
                    </span>
                    <span className="text-[#1d1d1d]/30">|</span>
                    <span className="font-mono-label text-[10px] text-[#1d1d1d]/50">
                      {post.readTime} min read
                    </span>
                  </div>
                  <h3 className="font-display text-lg font-semibold text-[#1d1d1d] group-hover:text-[#ff4b1f] transition-colors line-clamp-2">
                    {post.title}
                  </h3>
                  <p className="text-sm text-[#1d1d1d]/60 mt-2 line-clamp-2">
                    {post.excerpt}
                  </p>
                  <div className="mt-4 flex items-center gap-1 text-[#1d1d1d]/50 group-hover:text-[#ff4b1f] transition-colors">
                    <BookOpen size={14} />
                    <span className="font-mono-label text-xs">Read article</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-8 text-center md:hidden">
            <Link
              to="/thoughts"
              className="inline-flex items-center gap-2 font-mono-label text-sm text-[#1d1d1d]/60 hover:text-[#ff4b1f] transition-colors"
            >
              Read all articles
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-[#1d1d1d] py-20 px-6 lg:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { value: '10+', label: 'Projects Built' },
              { value: '20+', label: 'Technologies Learned' },
              { value: '50+', label: 'AI Experiments' },
              { value: '1', label: 'Mission: Build Future AI' },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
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

      {/* CTA Section */}
      <section ref={ctaRef} className="bg-[#fcfcfc] py-32 px-6 lg:px-12">
        <div className="cta-content max-w-5xl mx-auto text-center">
          <h2 className="font-display text-[clamp(2.5rem,8vw,6rem)] font-bold leading-none tracking-tighter text-[#1d1d1d]">
            LET'S BUILD THE{' '}
            <span className="gradient-text">FUTURE.</span>
          </h2>
          <p className="mt-6 text-lg text-[#1d1d1d]/60 max-w-2xl mx-auto">
            Have an idea? Want to collaborate on an AI project? Or just want to connect?
            I am always open to interesting conversations.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/contact"
              className="group inline-flex items-center gap-2 px-8 py-4 bg-[#1d1d1d] text-[#fcfcfc] font-mono-label text-sm uppercase tracking-wider hover:bg-[#ff4b1f] transition-colors duration-300"
            >
              Start a Conversation
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <a
              href="https://wa.me/9779712058675?text=Hi%20Sujal!%20I%20saw%20your%20portfolio%20and%20wanted%20to%20connect."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-4 border-2 border-[#1d1d1d] text-[#1d1d1d] font-mono-label text-sm uppercase tracking-wider hover:bg-[#1d1d1d] hover:text-[#fcfcfc] transition-colors duration-300"
            >
              WhatsApp Me
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
