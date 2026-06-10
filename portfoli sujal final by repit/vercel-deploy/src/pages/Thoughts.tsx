import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router';
import { BookOpen, Clock, Tag, ArrowRight, Search } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);
import { blogPosts } from '@/data/blog';

const categories = ['All', 'AI Research', 'Development'];

export default function Thoughts() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredPosts, setFilteredPosts] = useState(blogPosts);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let filtered = blogPosts;
    if (activeCategory !== 'All') {
      filtered = filtered.filter((p) => p.category === activeCategory);
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.excerpt.toLowerCase().includes(q) ||
          p.tags.some((t) => t.toLowerCase().includes(q))
      );
    }
    setFilteredPosts(filtered);
  }, [activeCategory, searchQuery]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.blog-reveal',
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.08,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
          },
        }
      );
    });
    return () => ctx.revert();
  }, [filteredPosts]);

  return (
    <main ref={sectionRef} className="bg-[#1d1d1d] min-h-screen pt-24">
      <section className="px-6 lg:px-12 py-16 lg:py-24">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="blog-reveal mb-12">
            <span className="font-mono-label text-sm text-[#ff4b1f] uppercase tracking-widest">
              Blog & Articles
            </span>
            <h1 className="font-display text-[clamp(2.5rem,6vw,5rem)] font-bold leading-none tracking-tighter text-[#fcfcfc] mt-4">
              THOUGHTS
            </h1>
            <p className="mt-4 text-[#fcfcfc]/60 max-w-2xl">
              Sharing my journey, insights, and deep dives into AI, building software products, and
              my experience as a student developer.
            </p>
          </div>

          {/* Search & Filter */}
          <div className="blog-reveal flex flex-col md:flex-row items-start md:items-center gap-4 mb-12">
            <div className="relative flex-1 w-full md:max-w-md">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#fcfcfc]/30" />
              <input
                type="text"
                placeholder="Search articles..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-white/5 border border-white/10 text-[#fcfcfc] font-mono-label text-sm placeholder:text-[#fcfcfc]/30 focus:outline-none focus:border-[#ff4b1f]/50 transition-colors"
              />
            </div>
            <div className="flex items-center gap-2 overflow-x-auto pb-2 w-full md:w-auto">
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
          </div>

          {/* Featured Post */}
          {filteredPosts.length > 0 && activeCategory === 'All' && !searchQuery && (
            <Link
              to={`/thoughts/${filteredPosts[0].slug}`}
              className="blog-reveal group block mb-12 bg-[#fcfcfc]/5 border border-white/5 overflow-hidden hover:border-[#ff4b1f]/30 transition-all duration-500"
            >
              <div className="grid md:grid-cols-2">
                <div className="aspect-[3/2] md:aspect-auto overflow-hidden bg-[#2d2d2d] flex items-center justify-center min-h-[200px]">
                  <span className="font-mono-label text-xs text-[#fcfcfc]/20 uppercase tracking-widest">
                    {filteredPosts[0].category}
                  </span>
                </div>
                <div className="p-8 lg:p-12 flex flex-col justify-center">
                  <div className="flex items-center gap-3 mb-4">
                    <span className="font-mono-label text-xs uppercase tracking-wider text-[#ff4b1f]">
                      {filteredPosts[0].category}
                    </span>
                    <span className="text-[#fcfcfc]/20">|</span>
                    <span className="font-mono-label text-xs text-[#fcfcfc]/40">
                      {filteredPosts[0].createdAt}
                    </span>
                  </div>
                  <h2 className="font-display text-2xl lg:text-3xl font-bold text-[#fcfcfc] group-hover:text-[#ff4b1f] transition-colors mb-4">
                    {filteredPosts[0].title}
                  </h2>
                  <p className="text-[#fcfcfc]/60 mb-6">{filteredPosts[0].excerpt}</p>
                  <div className="flex items-center gap-4">
                    <span className="inline-flex items-center gap-1.5 text-xs text-[#fcfcfc]/40">
                      <Clock size={14} />
                      {filteredPosts[0].readTime} min read
                    </span>
                    <span className="inline-flex items-center gap-1 text-[#ff4b1f] font-mono-label text-xs group-hover:gap-2 transition-all">
                      Read Article
                      <ArrowRight size={14} />
                    </span>
                  </div>
                </div>
              </div>
            </Link>
          )}

          {/* Posts Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {(activeCategory === 'All' && !searchQuery ? filteredPosts.slice(1) : filteredPosts).map(
              (post) => (
                <Link
                  key={post.id}
                  to={`/thoughts/${post.slug}`}
                  className="blog-reveal group block bg-[#fcfcfc]/5 border border-white/5 overflow-hidden hover:border-[#ff4b1f]/30 transition-all duration-500"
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
                      <span className="text-[#fcfcfc]/20">|</span>
                      <span className="inline-flex items-center gap-1 font-mono-label text-[10px] text-[#fcfcfc]/40">
                        <Clock size={12} />
                        {post.readTime} min
                      </span>
                    </div>
                    <h3 className="font-display text-lg font-semibold text-[#fcfcfc] group-hover:text-[#ff4b1f] transition-colors line-clamp-2 mb-2">
                      {post.title}
                    </h3>
                    <p className="text-sm text-[#fcfcfc]/50 line-clamp-2 mb-4">{post.excerpt}</p>
                    <div className="flex flex-wrap gap-2">
                      {post.tags.slice(0, 3).map((tag) => (
                        <span
                          key={tag}
                          className="inline-flex items-center gap-1 font-mono-label text-[10px] text-[#fcfcfc]/30"
                        >
                          <Tag size={10} />
                          {tag}
                        </span>
                      ))}
                    </div>
                    <div className="mt-4 flex items-center gap-1 text-[#fcfcfc]/40 group-hover:text-[#ff4b1f] transition-colors">
                      <BookOpen size={14} />
                      <span className="font-mono-label text-xs">Read article</span>
                    </div>
                  </div>
                </Link>
              )
            )}
          </div>

          {filteredPosts.length === 0 && (
            <div className="text-center py-24">
              <p className="text-[#fcfcfc]/40 font-mono-label text-sm">
                No articles found matching your criteria.
              </p>
              <button
                onClick={() => {
                  setActiveCategory('All');
                  setSearchQuery('');
                }}
                className="mt-4 text-[#ff4b1f] font-mono-label text-xs uppercase tracking-wider hover:underline"
              >
                Clear filters
              </button>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
