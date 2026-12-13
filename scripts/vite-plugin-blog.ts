// Turns content/blog/*.md into JS modules at build time. Each post is imported two ways:
//   post.md?meta  →  export const meta = { slug, title, date, description, tags, draft, project, readingMinutes }
//   post.md?body  →  export const html = '<p>…</p>'
// Keeping them as separate modules lets metadata be bundled eagerly while each body stays in its
// own lazily loaded chunk (one module imported both ways would pull every body into the main bundle).
// Markdown parsing (marked) and syntax highlighting (shiki) run here only, so no Markdown or
// highlighter code is shipped to the browser. Post HTML is trusted: it's authored in this repo.

import path from 'node:path';
import matter from 'gray-matter';
import { Marked, type Tokens } from 'marked';
import { createHighlighter, type Highlighter } from 'shiki';
import type { Plugin } from 'vite';

const LANGS = ['java', 'kotlin', 'typescript', 'tsx', 'javascript', 'json', 'yaml', 'bash', 'sql', 'xml', 'properties', 'dockerfile', 'hcl', 'diff', 'text'];

let highlighterPromise: Promise<Highlighter> | undefined;
const getHighlighter = () =>
  (highlighterPromise ??= createHighlighter({ themes: ['github-light', 'github-dark'], langs: LANGS }));

const slugify = (s: string) =>
  s.toLowerCase().replace(/<[^>]+>/g, '').replace(/[^a-z0-9\s-]/g, '').trim().replace(/\s+/g, '-');

const escapeAttr = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;');

const buildMarked = (highlighter: Highlighter) =>
  new Marked({
    gfm: true,
    renderer: {
      code({ text, lang }: Tokens.Code) {
        const language = lang && highlighter.getLoadedLanguages().includes(lang) ? lang : 'text';
        return highlighter.codeToHtml(text, {
          lang: language,
          themes: { light: 'github-light', dark: 'github-dark' },
          defaultColor: 'light',
        });
      },
      heading({ tokens, depth }: Tokens.Heading) {
        const inner = this.parser.parseInline(tokens);
        if (depth === 1) return `<h2>${inner}</h2>\n`; // the page owns the only <h1>
        const id = slugify(inner);
        return `<h${depth} id="${id}"><a href="#${id}" class="heading-anchor">${inner}</a></h${depth}>\n`;
      },
      link({ href, title, tokens }: Tokens.Link) {
        const text = this.parser.parseInline(tokens);
        const external = /^https?:\/\//.test(href);
        const attrs = [`href="${escapeAttr(href)}"`];
        if (title) attrs.push(`title="${escapeAttr(title)}"`);
        if (external) attrs.push('target="_blank"', 'rel="noopener noreferrer"');
        return `<a ${attrs.join(' ')}>${text}</a>`;
      },
      image({ href, title, text }: Tokens.Image) {
        const caption = title ? `<figcaption>${title}</figcaption>` : '';
        return `<figure><img src="${escapeAttr(href)}" alt="${escapeAttr(text)}" loading="lazy" />${caption}</figure>`;
      },
    },
  });

const toIsoDate = (value: unknown, file: string): string => {
  // YAML turns `date: 2026-12-13` into a Date; accept either form.
  const iso = value instanceof Date ? value.toISOString().slice(0, 10) : String(value ?? '');
  if (!/^\d{4}-\d{2}-\d{2}$/.test(iso)) throw new Error(`${file}: "date" must be YYYY-MM-DD, got "${iso}"`);
  return iso;
};

export function blogPlugin(): Plugin {
  let isBuild = false;
  return {
    name: 'portfolio-blog-markdown',
    enforce: 'pre',
    configResolved(config) {
      isBuild = config.command === 'build';
    },
    // `npm run build` writes dist/rss.xml (scripts/prerender.mjs). Serve the same feed in dev,
    // drafts included, so the RSS link works while writing.
    configureServer(server) {
      server.middlewares.use('/rss.xml', async (_req, res, next) => {
        try {
          const { posts } = await server.ssrLoadModule('/src/data/blog.ts');
          const { siteUrl, siteName } = await server.ssrLoadModule('/src/data/seo.ts');
          const { buildRss } = await server.ssrLoadModule('/src/data/rss.ts');
          res.setHeader('Content-Type', 'application/xml; charset=utf-8');
          res.end(buildRss(posts, siteUrl, siteName));
        } catch (err) {
          next(err);
        }
      });
    },
    async transform(source, id) {
      const [file, query = ''] = id.split('?');
      const part = new URLSearchParams(query).has('meta') ? 'meta' : new URLSearchParams(query).has('body') ? 'body' : 'both';
      if (!file.endsWith('.md') || !file.includes(`${path.sep}content${path.sep}blog${path.sep}`)) return null;

      const { data, content } = matter(source);
      const rel = path.relative(process.cwd(), file);
      for (const key of ['title', 'description'] as const) {
        if (typeof data[key] !== 'string' || !data[key].trim()) throw new Error(`${rel}: frontmatter "${key}" is required`);
      }

      const words = content.replace(/```[\s\S]*?```/g, ' ').split(/\s+/).filter(Boolean).length;
      const meta = {
        slug: path.basename(file, '.md'),
        title: data.title,
        description: data.description,
        date: toIsoDate(data.date, rel),
        updated: data.updated ? toIsoDate(data.updated, rel) : undefined,
        tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
        draft: data.draft === true,
        project: typeof data.project === 'string' ? data.project : undefined,
        readingMinutes: Math.max(1, Math.round(words / 220)),
      };

      // Production builds compile drafts to empty modules, so no draft title or text is ever deployed.
      if (isBuild && meta.draft) {
        return { code: part === 'body' ? 'export const html = "";\n' : 'export const meta = null;\nexport const html = "";\n', map: null };
      }

      const lines: string[] = [];
      if (part !== 'body') lines.push(`export const meta = ${JSON.stringify(meta)};`);
      if (part !== 'meta') lines.push(`export const html = ${JSON.stringify(await buildMarked(await getHighlighter()).parse(content))};`);
      return { code: lines.join('\n') + '\n', map: null };
    },
  };
}
