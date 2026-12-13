import type { PostMeta } from '@/types';

const escapeXml = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const rssDate = (iso: string) => new Date(`${iso}T00:00:00Z`).toUTCString();

/**
 * RSS 2.0 feed of the given posts (summaries only; readers click through to the site).
 * Used by scripts/prerender.mjs for dist/rss.xml and by the dev server for /rss.xml.
 *
 * public/rss.css makes the file readable if someone opens it in a browser. It's plain CSS because
 * browsers dropped XSLT (Chrome 158), and CSS only applies when the feed is served as
 * application/xml (see netlify.toml), not application/rss+xml.
 */
export const buildRss = (posts: PostMeta[], siteUrl: string, siteName: string): string => `<?xml version="1.0" encoding="UTF-8"?>
<?xml-stylesheet type="text/css" href="/rss.css"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(siteName)}: writing</title>
    <link>${siteUrl}/blog</link>
    <description>Notes on backend systems, performance work, open source, and the projects I build.</description>
    <language>en</language>
    <atom:link href="${siteUrl}/rss.xml" rel="self" type="application/rss+xml" />
${posts
  .map(
    (p) => `    <item>
      <title>${escapeXml(p.title)}</title>
      <link>${siteUrl}/blog/${p.slug}</link>
      <guid isPermaLink="true">${siteUrl}/blog/${p.slug}</guid>
      <pubDate>${rssDate(p.date)}</pubDate>
      <description>${escapeXml(p.description)}</description>
${p.tags.map((t) => `      <category>${escapeXml(t)}</category>`).join('\n')}
    </item>`,
  )
  .join('\n')}
  </channel>
</rss>
`;
