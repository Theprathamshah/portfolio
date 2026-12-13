import { Link } from 'react-router-dom';
import { formatPostDate, posts } from '@/data/blog';
import { Subscribe } from '../ui/Subscribe';

export const BlogIndex = () => (
  <section className="w-full max-w-3xl mx-auto">
    <header className="mb-12">
      <h1 className="text-4xl md:text-5xl font-extrabold text-retro-black dark:text-white tracking-tight mb-4">
        Writing
      </h1>
      <p className="text-lg text-retro-gray dark:text-white/70 leading-relaxed">
        Notes on backend systems, performance work, open source, and the projects I build: what I tried, what
        broke, and what I'd do differently.
      </p>
      {posts.length > 0 && (
      <a href="#subscribe" className="inline-flex items-center gap-1.5 mt-4 text-sm font-semibold text-retro-orange hover:underline">
        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M6.18 15.64a2.18 2.18 0 1 1 0 4.36 2.18 2.18 0 0 1 0-4.36M4 4.44A15.56 15.56 0 0 1 19.56 20h-2.83A12.73 12.73 0 0 0 4 7.27zm0 5.66a9.9 9.9 0 0 1 9.9 9.9h-2.83A7.07 7.07 0 0 0 4 12.93z" />
        </svg>
        Follow new posts
      </a>
      )}
    </header>

    {posts.length === 0 ? (
      <p className="text-retro-gray dark:text-white/70">The first posts are on their way.</p>
    ) : (
      <ol className="flex flex-col divide-y divide-retro-black/10 dark:divide-white/10 border-y border-retro-black/10 dark:border-white/10">
        {posts.map((post) => (
          <li key={post.slug}>
            <Link to={`/blog/${post.slug}`} className="group block py-7">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-retro-gray/80 dark:text-white/60 mb-2">
                <time dateTime={post.date}>{formatPostDate(post.date)}</time>
                <span aria-hidden="true">·</span>
                <span>{post.readingMinutes} min read</span>
                {post.draft && (
                  <span className="px-2 py-0.5 rounded-full bg-amber-500/15 text-amber-700 dark:text-amber-300 text-xs font-semibold">
                    Draft (dev only)
                  </span>
                )}
              </div>
              <h2 className="text-xl md:text-2xl font-bold text-retro-black dark:text-white group-hover:text-retro-orange transition-colors mb-2">
                {post.title}
              </h2>
              <p className="text-retro-gray dark:text-white/70 leading-relaxed">{post.description}</p>
              {post.tags.length > 0 && (
                <ul className="flex flex-wrap gap-2 mt-3" aria-label="Tags">
                  {post.tags.map((tag) => (
                    <li key={tag} className="text-xs font-medium text-retro-gray/80 dark:text-white/60">
                      #{tag}
                    </li>
                  ))}
                </ul>
              )}
            </Link>
          </li>
        ))}
      </ol>
    )}

    {posts.length > 0 && (
      <div className="mt-12">
        <Subscribe id="subscribe" />
      </div>
    )}
  </section>
);
