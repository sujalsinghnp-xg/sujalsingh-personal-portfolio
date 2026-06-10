import { useParams, Link, Navigate } from 'react-router';
import { ArrowLeft, Clock, Tag, Calendar, ChevronRight } from 'lucide-react';
import { blogPosts } from '@/data/blog';

export default function BlogPost() {
  const { slug } = useParams<{ slug: string }>();
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) {
    return <Navigate to="/thoughts" replace />;
  }

  const relatedPosts = blogPosts
    .filter((p) => p.id !== post.id && p.tags.some((t) => post.tags.includes(t)))
    .slice(0, 2);

  const contentHtml = post.content
    .split('\n\n')
    .map((paragraph) => {
      if (paragraph.startsWith('## ')) {
        return `<h2 class="font-display text-2xl font-bold text-[#fcfcfc] mt-12 mb-4">${paragraph.replace('## ', '')}</h2>`;
      }
      if (paragraph.startsWith('### ')) {
        return `<h3 class="font-display text-xl font-semibold text-[#fcfcfc] mt-8 mb-3">${paragraph.replace('### ', '')}</h3>`;
      }
      if (paragraph.startsWith('- ')) {
        const items = paragraph.split('\n').map((item) => item.replace('- ', ''));
        return `<ul class="list-disc list-inside space-y-2 text-[#fcfcfc]/70 my-4">${items.map((item) => `<li>${item}</li>`).join('')}</ul>`;
      }
      if (paragraph.startsWith('1. ')) {
        const items = paragraph.split('\n').map((item) => item.replace(/^\d+\. /, ''));
        return `<ol class="list-decimal list-inside space-y-2 text-[#fcfcfc]/70 my-4">${items.map((item) => `<li>${item}</li>`).join('')}</ol>`;
      }
      return `<p class="text-[#fcfcfc]/70 leading-relaxed mb-4">${paragraph}</p>`;
    })
    .join('\n');

  return (
    <main className="bg-[#1d1d1d] min-h-screen pt-24">
      {/* Hero Banner */}
      <div className="w-full h-[40vh] lg:h-[50vh] overflow-hidden relative bg-[#2d2d2d] flex items-center justify-center">
        <div className="text-center z-10">
          <span className="font-mono-label text-sm text-[#ff4b1f] uppercase tracking-widest">
            {post.category}
          </span>
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-[#1d1d1d] via-[#1d1d1d]/50 to-transparent" />
      </div>

      <article className="px-6 lg:px-12 py-12">
        <div className="max-w-3xl mx-auto">
          <Link
            to="/thoughts"
            className="inline-flex items-center gap-2 font-mono-label text-xs text-[#fcfcfc]/50 hover:text-[#ff4b1f] transition-colors mb-8"
          >
            <ArrowLeft size={14} />
            Back to Thoughts
          </Link>

          <div className="flex items-center gap-4 mb-6">
            <span className="font-mono-label text-xs uppercase tracking-wider text-[#ff4b1f] px-3 py-1 bg-[#ff4b1f]/10">
              {post.category}
            </span>
            <span className="inline-flex items-center gap-1 font-mono-label text-xs text-[#fcfcfc]/40">
              <Calendar size={14} />
              {post.createdAt}
            </span>
            <span className="inline-flex items-center gap-1 font-mono-label text-xs text-[#fcfcfc]/40">
              <Clock size={14} />
              {post.readTime} min read
            </span>
          </div>

          <h1 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-[#fcfcfc] leading-tight mb-6">
            {post.title}
          </h1>

          <div className="flex flex-wrap gap-2 mb-12">
            {post.tags.map((tag) => (
              <span
                key={tag}
                className="inline-flex items-center gap-1 font-mono-label text-xs text-[#fcfcfc]/40"
              >
                <Tag size={12} />
                {tag}
              </span>
            ))}
          </div>

          <div className="w-16 h-0.5 bg-[#ff4b1f] mb-12" />

          <div
            className="prose prose-invert max-w-none"
            dangerouslySetInnerHTML={{ __html: contentHtml }}
          />

          <div className="mt-16 pt-8 border-t border-white/5">
            <p className="font-mono-label text-xs text-[#fcfcfc]/40 uppercase tracking-wider mb-4">
              Share this article
            </p>
            <div className="flex gap-3">
              <a
                href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(post.title)}&url=${encodeURIComponent(window.location.href)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 bg-white/5 text-[#fcfcfc]/60 font-mono-label text-xs hover:bg-[#ff4b1f] hover:text-white transition-colors"
              >
                Twitter
              </a>
              <a
                href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(window.location.href)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 bg-white/5 text-[#fcfcfc]/60 font-mono-label text-xs hover:bg-[#ff4b1f] hover:text-white transition-colors"
              >
                LinkedIn
              </a>
              <button
                onClick={() => navigator.clipboard.writeText(window.location.href)}
                className="px-4 py-2 bg-white/5 text-[#fcfcfc]/60 font-mono-label text-xs hover:bg-[#ff4b1f] hover:text-white transition-colors"
              >
                Copy Link
              </button>
            </div>
          </div>
        </div>
      </article>

      {relatedPosts.length > 0 && (
        <section className="px-6 lg:px-12 py-16 border-t border-white/5">
          <div className="max-w-3xl mx-auto">
            <h3 className="font-display text-xl font-bold text-[#fcfcfc] mb-8">
              Related Articles
            </h3>
            <div className="space-y-4">
              {relatedPosts.map((related) => (
                <Link
                  key={related.id}
                  to={`/thoughts/${related.slug}`}
                  className="group flex items-center gap-4 p-4 bg-white/5 border border-white/5 hover:border-[#ff4b1f]/30 transition-all"
                >
                  <div className="w-20 h-14 bg-[#2d2d2d] flex-shrink-0 flex items-center justify-center">
                    <span className="font-mono-label text-[8px] text-[#fcfcfc]/20 uppercase">
                      {related.category}
                    </span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-display text-sm font-semibold text-[#fcfcfc] group-hover:text-[#ff4b1f] transition-colors truncate">
                      {related.title}
                    </h4>
                    <span className="font-mono-label text-[10px] text-[#fcfcfc]/40">
                      {related.readTime} min read
                    </span>
                  </div>
                  <ChevronRight
                    size={16}
                    className="text-[#fcfcfc]/20 group-hover:text-[#ff4b1f] transition-colors flex-shrink-0"
                  />
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </main>
  );
}
