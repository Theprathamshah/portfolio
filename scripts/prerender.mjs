// Pre-renders every route in src/data/seo.ts into static HTML after `vite build`.
//
// For each route it writes dist/<route>/index.html with the page's HTML already in #root
// and its own <title>, description, canonical URL, Open Graph/Twitter tags, preview image
// (dist/og/…png, see og-image.mjs) and JSON-LD, so crawlers and link previews see real content.
// It also writes dist/404.html (served by Netlify with a 404 status for unknown paths),
// dist/sitemap.xml, dist/robots.txt and dist/rss.xml (published blog posts).
//
// Analytics: set UMAMI_WEBSITE_ID (and optionally UMAMI_SCRIPT_URL for a self-hosted Umami) in the
// build environment to add the Umami script to every page. Without it, no analytics are loaded.
//
// Expects the server bundle from `vite build --ssr src/entry-server.tsx --outDir dist-ssr`.

import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { ogImage } from './og-image.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const distDir = path.join(root, 'dist');
const ssrDir = path.join(root, 'dist-ssr');

const { render, routeMeta, notFoundMeta, siteUrl, siteName, jobTitle, ogImagePath, structuredData, posts, buildRss } = await import(
  pathToFileURL(path.join(ssrDir, 'entry-server.js')).href
);

const template = await readFile(path.join(distDir, 'index.html'), 'utf8');
const SEO_BLOCK = /<!-- seo:start[\s\S]*?<!-- seo:end -->/;
if (!SEO_BLOCK.test(template)) throw new Error('index.html is missing the <!-- seo:start --> … <!-- seo:end --> block');
if (!template.includes('<div id="root"></div>')) throw new Error('index.html is missing an empty <div id="root"></div>');

const host = new URL(siteUrl).host;

// Umami analytics, only when configured. data-domains stops deploy previews and localhost from
// being counted. Umami tracks client-side route changes on its own.
const umamiId = process.env.UMAMI_WEBSITE_ID?.trim();
const umamiSrc = process.env.UMAMI_SCRIPT_URL?.trim() || 'https://cloud.umami.is/script.js';
const analyticsTag = umamiId
  ? `<script defer src="${umamiSrc}" data-website-id="${umamiId}" data-domains="${host}"></script>`
  : '';
console.log(umamiId ? `analytics: Umami (${umamiSrc})` : 'analytics: off (UMAMI_WEBSITE_ID not set)');

// JSON inside <script> must not contain "</script>" or "<!--"; escaping "<" covers both.
const jsonLd = (data) => `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`;

const escapeHtml = (s) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const headFor = (meta) => {
  const url = meta.path === '/' ? `${siteUrl}/` : `${siteUrl}${meta.path}`;
  const title = escapeHtml(meta.title);
  const description = escapeHtml(meta.description);
  const tags = [
    `<title>${title}</title>`,
    `<meta name="description" content="${description}" />`,
  ];
  if (meta.noindex) {
    tags.push('<meta name="robots" content="noindex" />');
  } else {
    tags.push(
      `<link rel="canonical" href="${url}" />`,
      `<meta property="og:type" content="${meta.article ? 'article' : 'website'}" />`,
      `<meta property="og:site_name" content="${escapeHtml(siteName)}" />`,
      `<meta property="og:url" content="${url}" />`,
      `<meta property="og:title" content="${title}" />`,
      `<meta property="og:description" content="${description}" />`,
      `<meta property="og:image" content="${siteUrl}${ogImagePath(meta.path)}" />`,
      '<meta property="og:image:width" content="1200" />',
      '<meta property="og:image:height" content="630" />',
      `<meta property="og:image:alt" content="${title}" />`,
      '<meta name="twitter:card" content="summary_large_image" />',
      `<meta name="twitter:title" content="${title}" />`,
      `<meta name="twitter:description" content="${description}" />`,
      `<meta name="twitter:image" content="${siteUrl}${ogImagePath(meta.path)}" />`,
    );
    const data = structuredData(meta);
    if (data) tags.push(jsonLd(data));
    if (meta.article) {
      tags.push(`<meta property="article:published_time" content="${meta.article.published}" />`);
      if (meta.article.modified) tags.push(`<meta property="article:modified_time" content="${meta.article.modified}" />`);
      for (const tag of meta.article.tags) tags.push(`<meta property="article:tag" content="${escapeHtml(tag)}" />`);
    }
  }
  if (posts.length > 0) {
    tags.push(`<link rel="alternate" type="application/rss+xml" title="${escapeHtml(siteName)}: writing" href="${siteUrl}/rss.xml" />`);
  }
  if (analyticsTag) tags.push(analyticsTag);
  return tags.join('\n    ');
};

const renderPage = async (meta, urlPath, { notFound = false } = {}) => {
  const appHtml = await render(urlPath);
  // 404.html is served at arbitrary URLs, so its markup can't match what the browser would render
  // there (e.g. the active nav link). main.tsx re-renders it instead of hydrating when it sees this flag.
  const rootTag = notFound ? '<div id="root" data-not-found>' : '<div id="root">';
  return template
    .replace(SEO_BLOCK, headFor(meta))
    .replace('<div id="root"></div>', `${rootTag}${appHtml}</div>`);
};

for (const meta of routeMeta) {
  const html = await renderPage(meta, meta.path);
  const outFile = meta.path === '/' ? path.join(distDir, 'index.html') : path.join(distDir, meta.path, 'index.html');
  await mkdir(path.dirname(outFile), { recursive: true });
  await writeFile(outFile, html);
  console.log(`prerendered ${meta.path.padEnd(14)} → ${path.relative(root, outFile)}`);

  if (!meta.noindex) {
    const ogFile = path.join(distDir, ogImagePath(meta.path));
    await mkdir(path.dirname(ogFile), { recursive: true });
    await writeFile(ogFile, await ogImage({ meta, siteName, jobTitle, host }));
  }
}
console.log('wrote dist/og/*.png (preview images)');

await writeFile(path.join(distDir, '404.html'), await renderPage(notFoundMeta, notFoundMeta.path, { notFound: true }));
console.log(`prerendered ${'(404)'.padEnd(14)} → dist/404.html`);

const today = new Date().toISOString().slice(0, 10);
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routeMeta
  .filter((m) => !m.noindex)
  .map(
    (m) => `  <url>
    <loc>${m.path === '/' ? `${siteUrl}/` : `${siteUrl}${m.path}`}</loc>
    <lastmod>${today}</lastmod>
    <priority>${(m.priority ?? 0.5).toFixed(1)}</priority>
  </url>`,
  )
  .join('\n')}
</urlset>
`;
await writeFile(path.join(distDir, 'sitemap.xml'), sitemap);
await writeFile(path.join(distDir, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`);
console.log('wrote dist/sitemap.xml and dist/robots.txt');

// RSS feed of published posts (built by src/data/rss.ts, shared with the dev server).
const rss = buildRss(posts, siteUrl, siteName);
await writeFile(path.join(distDir, 'rss.xml'), rss);
console.log(`wrote dist/rss.xml (${posts.length} post${posts.length === 1 ? '' : 's'})`);

await rm(ssrDir, { recursive: true, force: true });
