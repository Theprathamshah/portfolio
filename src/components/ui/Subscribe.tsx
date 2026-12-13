import { useState } from 'react';
import { siteUrl } from '@/data/seo';
import { socialLinks } from '@/data/portfolio';

const feedUrl = `${siteUrl}/rss.xml`;
const readers = [
  { name: 'Feedly', href: `https://feedly.com/i/subscription/feed%2F${encodeURIComponent(feedUrl)}` },
  { name: 'Inoreader', href: `https://www.inoreader.com/?add_feed=${encodeURIComponent(feedUrl)}` },
];

/**
 * How to follow new posts. Lives on the site rather than in rss.xml: browsers no longer apply
 * XSLT (removed in Chrome 158), so the feed file itself can't offer buttons or links.
 */
export const Subscribe = ({ id }: { id?: string }) => {
  const [copied, setCopied] = useState(false);
  const linkedIn = socialLinks.find((s) => s.icon === 'linkedin');

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(feedUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard can be blocked (permissions, insecure context); the URL stays visible to copy by hand.
    }
  };

  const pill =
    'px-3.5 py-2 rounded-full text-sm font-semibold border border-retro-black/10 dark:border-white/10 bg-retro-black/5 dark:bg-white/5 text-retro-black dark:text-white hover:border-retro-orange/40 transition-colors';

  return (
    <section id={id} aria-labelledby="subscribe-heading" className="glass-card p-5 md:p-6 border border-retro-black/10 dark:border-white/10">
      <h2 id="subscribe-heading" className="text-base font-bold text-retro-black dark:text-white mb-1">
        Follow new posts
      </h2>
      <p className="text-sm text-retro-gray dark:text-white/70 mb-4 leading-relaxed">
        Add the feed to a reader and new posts arrive automatically. No account or email needed.
      </p>

      <div className="flex flex-col sm:flex-row gap-2 mb-4">
        <code className="flex-1 min-w-0 px-3 py-2 rounded-lg bg-retro-black/5 dark:bg-white/10 text-sm font-mono text-retro-black dark:text-white truncate select-all">
          {feedUrl}
        </code>
        <button
          type="button"
          onClick={copy}
          className="px-4 py-2 rounded-lg text-sm font-bold bg-gradient-to-r from-retro-orange to-retro-rust text-white shrink-0"
          aria-live="polite"
        >
          {copied ? 'Copied' : 'Copy feed URL'}
        </button>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        {readers.map((r) => (
          <a key={r.name} href={r.href} target="_blank" rel="noopener noreferrer" className={pill}>
            Open in {r.name}
          </a>
        ))}
        {linkedIn && (
          <a href={linkedIn.url} target="_blank" rel="noopener noreferrer" className={pill}>
            Follow on LinkedIn
          </a>
        )}
      </div>
    </section>
  );
};
