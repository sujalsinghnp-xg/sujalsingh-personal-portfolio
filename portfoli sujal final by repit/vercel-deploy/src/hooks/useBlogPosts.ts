import { useState, useEffect, useCallback } from 'react';
import { blogPosts as staticPosts, type BlogPost } from '@/data/blog';

const STORAGE_KEY = 'ss_portfolio_blog_posts';

function loadCustomPosts(): BlogPost[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as BlogPost[]) : [];
  } catch {
    return [];
  }
}

function saveCustomPosts(posts: BlogPost[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(posts));
}

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-');
}

export function useBlogPosts() {
  const [customPosts, setCustomPosts] = useState<BlogPost[]>(loadCustomPosts);

  useEffect(() => {
    saveCustomPosts(customPosts);
  }, [customPosts]);

  const allPosts = [...customPosts, ...staticPosts];

  const getPost = useCallback(
    (slug: string) => allPosts.find((p) => p.slug === slug),
    [customPosts]
  );

  const isCustomPost = useCallback(
    (slug: string) => customPosts.some((p) => p.slug === slug),
    [customPosts]
  );

  const createPost = useCallback(
    (data: Omit<BlogPost, 'id' | 'slug'> & { slug?: string }) => {
      const slug = data.slug?.trim() || slugify(data.title);
      const id = `custom-${Date.now()}`;
      const newPost: BlogPost = { ...data, id, slug, published: true };
      setCustomPosts((prev) => [newPost, ...prev]);
      return newPost;
    },
    []
  );

  const updatePost = useCallback((slug: string, data: Partial<BlogPost>) => {
    setCustomPosts((prev) =>
      prev.map((p) => (p.slug === slug ? { ...p, ...data } : p))
    );
  }, []);

  const deletePost = useCallback((slug: string) => {
    setCustomPosts((prev) => prev.filter((p) => p.slug !== slug));
  }, []);

  return { allPosts, customPosts, getPost, isCustomPost, createPost, updatePost, deletePost };
}
