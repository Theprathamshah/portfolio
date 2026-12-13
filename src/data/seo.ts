/**
 * Per-route metadata. Used by:
 * - scripts/prerender.mjs: writes <title>, description, canonical and Open Graph/Twitter tags into each page's HTML,
 *   and generates sitemap.xml
 * - Layout: keeps document.title and the description in sync during client-side navigation
 */

export const siteUrl = 'https://prathamshah.netlify.app';
export const defaultOgImage = `${siteUrl}/og-image.jpg`;
export const siteName = 'Pratham Shah';

export interface RouteMeta {
  path: string;
  title: string;
  description: string;
  /** Excluded from the sitemap and marked noindex. */
  noindex?: boolean;
  /** Sitemap priority, 0–1. */
  priority?: number;
}

export const routeMeta: RouteMeta[] = [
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
      'Java, Spring Boot, Node.js and AWS (Lambda, EventBridge, SQS, Step Functions), plus React, Next.js and WebAssembly on the frontend.',
    priority: 0.7,
  },
  {
    path: '/achievements',
    title: 'Achievements | Pratham Shah',
    description:
      'Merged open-source PRs to Spring Cloud AWS and CNCF Backstage, LeetCode Knight (2,030 rating), and GitHub activity.',
    priority: 0.8,
  },
  {
    path: '/contact',
    title: 'Contact | Pratham Shah',
    description: 'Get in touch with Pratham Shah about backend and distributed systems roles.',
    priority: 0.6,
  },
];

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
