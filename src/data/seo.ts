/**
 * Per-route metadata. Used by:
 * - scripts/prerender.mjs: writes <title>, description, canonical and Open Graph/Twitter tags into each page's HTML,
 *   and generates sitemap.xml
 * - Layout: keeps document.title and the description in sync during client-side navigation
 */

import { posts } from './blog';
import { experiences, profiles, socialLinks } from './portfolio';

/**
 * The site's public origin, used for canonical URLs, the sitemap, robots.txt, the RSS feed and
 * preview images. To move to a custom domain, change this one line (see README, "Custom domain").
 */
export const siteUrl = 'https://prathamshah.netlify.app';
export const siteName = 'Pratham Shah';
export const jobTitle = 'Backend & Distributed Systems Engineer';

export interface RouteMeta {
  path: string;
  title: string;
  description: string;
  /** Excluded from the sitemap and marked noindex. */
  noindex?: boolean;
  /** Sitemap priority, 0–1. */
  priority?: number;
  /** Blog posts are Open Graph "article"s with publish dates. */
  article?: { published: string; modified?: string; tags: string[]; readingMinutes: number };
}

/** Where the build writes the route's 1200×630 preview image (see scripts/og-image.mjs). */
export const ogImagePath = (path: string) => (path === '/' ? '/og/home.png' : `/og${path}.png`);

const staticRoutes: RouteMeta[] = [
  {
    path: '/',
    title: 'Pratham Shah | Backend & Distributed Systems Engineer',
    description:
      'Software engineer with 2+ years building backend services and event-driven systems on AWS with Java, Spring Boot and Node.js. Merged PRs to Spring Cloud AWS and CNCF Backstage.',
    priority: 1.0,
  },
  {
    path: '/projects',
    title: 'Projects | Pratham Shah',
    description:
      'Case studies covering problem, architecture, trade-offs and outcome: ScatterMerge (Java virtual threads), Voxi (WebAssembly audio), and production AWS systems for Wickes.',
    priority: 0.9,
  },
  {
    path: '/experience',
    title: 'Experience | Pratham Shah',
    description:
      'Fullstack Software Developer at Elevation Services since 2024 and acting team lead on Wickes inventory and replenishment systems; earlier Java and MERN internships.',
    priority: 0.8,
  },
  {
    path: '/tech',
    title: 'Tech Stack | Pratham Shah',
    description:
      'The tools Pratham Shah has used in production (Java, Spring Boot, AWS Lambda, EventBridge, SQS, Step Functions, MySQL) and in personal projects, with where each was used.',
    priority: 0.7,
  },
  {
    path: '/achievements',
    title: 'Achievements | Pratham Shah',
    description:
      'Merged open-source PRs to Spring Cloud AWS and CNCF Backstage, LeetCode Knight (2,030 contest rating), and GitHub activity.',
    priority: 0.8,
  },
  {
    path: '/contact',
    title: 'Contact | Pratham Shah',
    description: 'Get in touch with Pratham Shah about backend and distributed systems roles.',
    priority: 0.6,
  },
];

const blogIndexMeta: RouteMeta = {
  path: '/blog',
  title: 'Writing | Pratham Shah',
  description:
    'Notes by Pratham Shah on backend systems, performance work, open source, and the projects he builds.',
  priority: 0.8,
  // Pre-rendered either way; kept out of the sitemap and search results until there's something to read.
  noindex: posts.length === 0,
};

const postMeta: RouteMeta[] = posts.map((post) => ({
  path: `/blog/${post.slug}`,
  title: `${post.title} | Pratham Shah`,
  description: post.description,
  priority: 0.7,
  article: { published: post.date, modified: post.updated, tags: post.tags, readingMinutes: post.readingMinutes },
}));

/** Every pre-rendered route. Drafts are excluded in production builds (see data/blog.ts). */
export const routeMeta: RouteMeta[] = [...staticRoutes, blogIndexMeta, ...postMeta];

export const notFoundMeta: RouteMeta = {
  path: '/404',
  title: 'Page not found | Pratham Shah',
  description: 'This page does not exist.',
  noindex: true,
};

export const getRouteMeta = (pathname: string): RouteMeta => {
  const normalized = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname;
  return routeMeta.find((r) => r.path === normalized) ?? notFoundMeta;
};

const absolute = (path: string) => (path === '/' ? `${siteUrl}/` : `${siteUrl}${path}`);

const person = {
  '@type': 'Person',
  '@id': `${siteUrl}/#person`,
  name: siteName,
  url: `${siteUrl}/`,
  jobTitle,
  worksFor: experiences[0] ? { '@type': 'Organization', name: experiences[0].company } : undefined,
  sameAs: [...new Set([...socialLinks.map((l) => l.url), ...profiles.map((p) => p.link)])],
  knowsAbout: ['Java', 'Spring Boot', 'AWS', 'Event-driven architecture', 'Distributed systems', 'Node.js'],
};

/**
 * schema.org JSON-LD for a route: Person and WebSite on the home page, BlogPosting on posts.
 * Helps search engines show the right name, title and profiles for the site.
 */
export const structuredData = (meta: RouteMeta): object | null => {
  if (meta.path === '/') {
    return {
      '@context': 'https://schema.org',
      '@graph': [
        person,
        { '@type': 'WebSite', '@id': `${siteUrl}/#website`, url: `${siteUrl}/`, name: siteName, publisher: { '@id': person['@id'] } },
      ],
    };
  }
  if (meta.article) {
    return {
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      headline: meta.title.replace(/ \| Pratham Shah$/, ''),
      description: meta.description,
      url: absolute(meta.path),
      mainEntityOfPage: absolute(meta.path),
      image: `${siteUrl}${ogImagePath(meta.path)}`,
      datePublished: meta.article.published,
      dateModified: meta.article.modified ?? meta.article.published,
      keywords: meta.article.tags.join(', '),
      author: { '@type': 'Person', '@id': person['@id'], name: siteName, url: `${siteUrl}/` },
    };
  }
  return null;
};
