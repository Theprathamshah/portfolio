import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

export const NotFound = () => {
  const { pathname } = useLocation();
  // 404.html is pre-rendered once (at /404) and served for every unknown URL, so the real path is
  // only known in the browser. Show it after hydration to keep server and client markup identical.
  const [shownPath, setShownPath] = useState<string | null>(null);
  useEffect(() => setShownPath(pathname), [pathname]);

  return (
    <section className="w-full max-w-xl mx-auto text-center py-16 flex flex-col items-center gap-6">
      <p className="text-7xl md:text-8xl font-extrabold text-retro-orange tracking-tight">404</p>
      <h1 className="text-3xl md:text-4xl font-extrabold text-retro-black dark:text-white tracking-tight">
        Page not found
      </h1>
      <p className="text-base text-retro-gray dark:text-white/70 leading-relaxed">
        {shownPath ? (
          <>
            Nothing lives at{' '}
            <code className="font-mono text-sm px-1.5 py-0.5 rounded bg-retro-black/5 dark:bg-white/10 break-all">{shownPath}</code>.{' '}
          </>
        ) : (
          'Nothing lives at this address. '
        )}
        It may have moved, or the link may be mistyped.
      </p>
      <div className="flex flex-wrap justify-center gap-4 pt-2">
        <Link
          to="/"
          className="px-6 py-3.5 rounded-full bg-gradient-to-r from-retro-orange to-retro-rust text-white font-bold text-sm hover:shadow-[0_0_20px_rgba(255,107,53,0.45)] transition-shadow"
        >
          Go to home page
        </Link>
        <Link
          to="/projects"
          className="px-6 py-3.5 rounded-full bg-retro-black/5 hover:bg-retro-black/10 dark:bg-white/5 dark:hover:bg-white/10 text-retro-black dark:text-white font-bold border border-retro-black/10 dark:border-white/10 text-sm transition-colors"
        >
          See projects
        </Link>
      </div>
    </section>
  );
};
