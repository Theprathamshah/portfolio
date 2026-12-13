// Pre-renders every route in src/data/seo.ts into static HTML after `vite build`.
//
// For each route it writes dist/<route>/index.html with the page's HTML already in #root
// and its own <title>, description, canonical URL and Open Graph/Twitter tags, so crawlers
// and link previews see real content. It also writes dist/404.html (served by Netlify with
// a 404 status for unknown paths), dist/sitemap.xml and dist/rss.xml (published blog posts).
//
// Expects the server bundle from `vite build --ssr src/entry-server.tsx --outDir dist-ssr`.

import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const distDir = path.join(root, 'dist');
const ssrDir = path.join(root, 'dist-ssr');

const { render, routeMeta, notFoundMeta, siteUrl, siteName, defaultOgImage, posts, buildRss } = await import(
  pathToFileURL(path.join(ssrDir, 'entry-server.js')).href
);

const template = await readFile(path.join(distDir, 'index.html'), 'utf8');
const SEO_BLOCK = /<!-- seo:start[\s\S]*?<!-- seo:end -->/;
if (!SEO_BLOCK.test(template)) throw new Error('index.html is missing the <!-- seo:start --> … <!-- seo:end --> block');
if (!template.includes('<div id="root"></div>')) throw new Error('index.html is missing an empty <div id="root"></div>');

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
      `<meta property="og:image" content="${defaultOgImage}" />`,
      '<meta name="twitter:card" content="summary_large_image" />',
      `<meta name="twitter:title" content="${title}" />`,
      `<meta name="twitter:description" content="${description}" />`,
      `<meta name="twitter:image" content="${defaultOgImage}" />`,
    );
    if (meta.article) {
      tags.push(`<meta property="article:published_time" content="${meta.article.published}" />`);
      if (meta.article.modified) tags.push(`<meta property="article:modified_time" content="${meta.article.modified}" />`);
      for (const tag of meta.article.tags) tags.push(`<meta property="article:tag" content="${escapeHtml(tag)}" />`);
    }
  }
  if (posts.length > 0) {
    tags.push(`<link rel="alternate" type="application/rss+xml" title="${escapeHtml(siteName)}: writing" href="${siteUrl}/rss.xml" />`);
  }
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
}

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
console.log('wrote dist/sitemap.xml');

// RSS feed of published posts (built by src/data/rss.ts, shared with the dev server).
const rss = buildRss(posts, siteUrl, siteName);
await writeFile(path.join(distDir, 'rss.xml'), rss);
console.log(`wrote dist/rss.xml (${posts.length} post${posts.length === 1 ? '' : 's'})`);

await rm(ssrDir, { recursive: true, force: true });
