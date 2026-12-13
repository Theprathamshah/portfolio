import type { PostMeta } from '@/types';

// Metadata for every post is bundled eagerly (it's small) so lists, SEO and the sitemap can use it.
// Post bodies are separate chunks, loaded only when a post is opened (see BlogPost.tsx).
// The ?meta / ?body queries are handled by scripts/vite-plugin-blog.ts.
// In production builds drafts compile to `meta = null` (see the plugin).
const metaModules = import.meta.glob<PostMeta | null>('/content/blog/*.md', { eager: true, import: 'meta', query: '?meta' });
const bodyLoaders = import.meta.glob<string>('/content/blog/*.md', { import: 'html', query: '?body' });

const showDrafts = import.meta.env.DEV;

/** Visible posts, newest first. Drafts only show in the dev server. */
export const posts: PostMeta[] = Object.values(metaModules)
  .filter((p): p is PostMeta => p !== null && (showDrafts || !p.draft))
  .sort((a, b) => b.date.localeCompare(a.date));

export const hasPosts = posts.length > 0;

export const getPost = (slug: string): PostMeta | undefined => posts.find((p) => p.slug === slug);

export const postsForProject = (projectTitle: string): PostMeta[] =>
  posts.filter((p) => p.project === projectTitle);

export const loadPostBody = (slug: string): Promise<string> | undefined =>
  bodyLoaders[`/content/blog/${slug}.md`]?.();

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

/**
 * "2026-12-13" → "13 Dec 2026". Done by hand rather than with toLocaleDateString so the
 * pre-rendered HTML and the browser always agree (no locale or timezone differences).
 */
export const formatPostDate = (iso: string): string => {
  const [y, m, d] = iso.split('-').map(Number);
  return `${d} ${MONTHS[(m ?? 1) - 1]} ${y}`;
};
