import { lazy, Suspense, type ComponentType, type LazyExoticComponent } from 'react';
import { Link, useParams } from 'react-router-dom';
import { featuredProjects } from '@/data/portfolio';
import { formatPostDate, getPost, loadPostBody, posts } from '@/data/blog';
import { NotFound } from './NotFound';
import { Subscribe } from '../ui/Subscribe';

// One lazy component per post, created once. During hydration React keeps the pre-rendered
// article HTML on screen until this chunk arrives, so there's no flash of empty content.
const bodyCache = new Map<string, LazyExoticComponent<ComponentType>>();
const getBody = (slug: string) => {
  let Body = bodyCache.get(slug);
  if (!Body) {
    Body = lazy(async () => {
      const html = (await loadPostBody(slug)) ?? '';
      const PostBody = () => <div dangerouslySetInnerHTML={{ __html: html }} />;
      return { default: PostBody };
    });
    bodyCache.set(slug, Body);
  }
  return Body;
};

export const BlogPost = () => {
  const { slug = '' } = useParams();
  const post = getPost(slug);
  if (!post) return <NotFound />;

  const Body = getBody(post.slug);
  const project = post.project ? featuredProjects.find((p) => p.title === post.project) : undefined;
  const index = posts.findIndex((p) => p.slug === post.slug);
  const newer = posts[index - 1];
  const older = posts[index + 1];

  return (
    <article className="w-full max-w-3xl mx-auto">
      <Link to="/blog" className="text-sm font-semibold text-retro-orange hover:underline">
        ← All writing
      </Link>

      <header className="mt-6 mb-10">
        <h1 className="text-3xl md:text-5xl font-extrabold text-retro-black dark:text-white tracking-tight leading-tight mb-4">
          {post.title}
        </h1>
        <p className="text-lg text-retro-gray dark:text-white/70 leading-relaxed mb-4">{post.description}</p>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-retro-gray/80 dark:text-white/60">
          <span className="font-semibold text-retro-black dark:text-white">Pratham Shah</span>
          <span aria-hidden="true">·</span>
          <time dateTime={post.date}>{formatPostDate(post.date)}</time>
          <span aria-hidden="true">·</span>
          <span>{post.readingMinutes} min read</span>
          {post.updated && (
            <>
              <span aria-hidden="true">·</span>
              <span>
                Updated <time dateTime={post.updated}>{formatPostDate(post.updated)}</time>
              </span>
            </>
          )}
          {post.draft && (
            <span className="px-2 py-0.5 rounded-full bg-amber-500/15 text-amber-700 dark:text-amber-300 text-xs font-semibold">
              Draft (dev only)
            </span>
          )}
        </div>
      </header>

      <div className="post-body prose prose-lg dark:prose-invert max-w-none">
        <Suspense fallback={<p className="text-retro-gray dark:text-white/60">Loading…</p>}>
          <Body />
        </Suspense>
      </div>

      <footer className="mt-14 pt-8 border-t border-retro-black/10 dark:border-white/10 flex flex-col gap-8">
        {project && (
          <div className="glass-card p-5 border border-retro-black/10 dark:border-white/10">
            <p className="text-sm text-retro-gray dark:text-white/70 mb-1">This post is about</p>
            <p className="text-lg font-bold text-retro-black dark:text-white mb-2">{project.title}</p>
            <div className="flex flex-wrap gap-4 text-sm font-semibold">
              <Link to="/projects" className="text-retro-orange hover:underline">
                Case study →
              </Link>
              {project.github && (
                <a href={project.github} target="_blank" rel="noopener noreferrer" className="text-retro-orange hover:underline">
                  Source on GitHub ↗
                </a>
              )}
            </div>
          </div>
        )}

        {(newer || older) && (
          <nav aria-label="More posts" className="grid sm:grid-cols-2 gap-4">
            {older ? (
              <Link to={`/blog/${older.slug}`} className="group">
                <span className="block text-sm text-retro-gray/80 dark:text-white/60">← Older</span>
                <span className="font-semibold text-retro-black dark:text-white group-hover:text-retro-orange">{older.title}</span>
              </Link>
            ) : (
              <span />
            )}
            {newer && (
              <Link to={`/blog/${newer.slug}`} className="group sm:text-right">
                <span className="block text-sm text-retro-gray/80 dark:text-white/60">Newer →</span>
                <span className="font-semibold text-retro-black dark:text-white group-hover:text-retro-orange">{newer.title}</span>
              </Link>
            )}
          </nav>
        )}

        <Subscribe />

        <p className="text-retro-gray dark:text-white/70">
          Questions or a different take? <Link to="/contact" className="text-retro-orange font-semibold hover:underline">Get in touch</Link>.
        </p>
      </footer>
    </article>
  );
};
