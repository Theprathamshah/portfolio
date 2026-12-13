import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ExternalLinkIcon, GitHubIcon, LinkedInIcon, LeetCodeIcon, MailIcon } from '../ui/Icons';
import {
  contactInfo,
  featuredProjects,
  heroImpactMetrics,
  heroIntro,
  homeProjectTitles,
  resumeUrl,
  socialLinks,
} from '@/data/portfolio';
import { formatPostDate, posts } from '@/data/blog';
import { SystemArchitecture } from '../ui/SystemArchitecture';
import { TechBadge } from '../ui/TechBadge';

const MotionLink = motion.create(Link);

const socialIcons = {
  github: GitHubIcon,
  linkedin: LinkedInIcon,
  leetcode: LeetCodeIcon,
};

const iconLinkClass =
  'p-2.5 rounded-full border border-retro-black/10 dark:border-white/10 hover:border-retro-orange/40 text-retro-gray/80 dark:text-white/60 hover:text-retro-orange transition-colors duration-300';

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay },
});

export const Hero = () => {
  const homeProjects = featuredProjects.filter((p) => homeProjectTitles.includes(p.title));

  return (
    <div className="w-full flex flex-col gap-16 lg:gap-20 py-4">
      {/* Intro + architecture diagram */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center w-full">
        <div className="lg:col-span-5 flex flex-col">
          <motion.div {...fadeUp(0)} className="mb-6">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-xs font-semibold text-emerald-700 dark:text-emerald-400 select-none">
              <span className="relative flex h-1.5 w-1.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-500" />
              </span>
              Available for opportunities
            </span>
          </motion.div>

          <motion.div {...fadeUp(0.1)} className="flex flex-col gap-3 mb-6">
            <p className="text-sm font-semibold text-retro-orange">Hi, I'm Pratham Shah</p>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-retro-black dark:text-white leading-[1.08] tracking-tight">
              I build <span className="text-retro-orange text-glow">scalable</span> distributed systems.
            </h1>
          </motion.div>

          <motion.p
            {...fadeUp(0.2)}
            className="text-base md:text-lg text-retro-gray dark:text-white/70 leading-relaxed mb-8 max-w-xl"
          >
            {heroIntro}
          </motion.p>

          <motion.div {...fadeUp(0.3)} className="flex flex-wrap items-center gap-4">
            <MotionLink
              to="/projects"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              className="px-6 py-3.5 rounded-full bg-gradient-to-r from-retro-orange to-retro-rust text-white font-bold hover:shadow-[0_0_20px_rgba(255,107,53,0.45)] transition-shadow duration-300 flex items-center gap-2 group text-sm"
            >
              View my work
              <svg className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </MotionLink>

            <a
              href={resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3.5 rounded-full bg-retro-black/5 hover:bg-retro-black/10 dark:bg-white/5 dark:hover:bg-white/10 text-retro-black dark:text-white font-bold border border-retro-black/10 dark:border-white/10 transition-colors duration-300 text-sm"
            >
              Read resume
            </a>

            <div className="flex items-center gap-2">
              {socialLinks
                .filter((link) => link.icon !== 'leetcode')
                .map((link) => {
                  const Icon = socialIcons[link.icon as keyof typeof socialIcons];
                  return (
                    <a
                      key={link.name}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={iconLinkClass}
                      aria-label={link.name}
                    >
                      <Icon className="w-5 h-5" />
                    </a>
                  );
                })}
              <a href={`mailto:${contactInfo.email}`} className={iconLinkClass} aria-label="Email">
                <MailIcon className="w-5 h-5" />
              </a>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="lg:col-span-7 w-full flex items-center justify-center"
        >
          <SystemArchitecture />
        </motion.div>
      </section>

      {/* Proof strip: the only place headline numbers appear on this page */}
      <motion.section
        aria-label="Highlights"
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="grid grid-cols-2 lg:grid-cols-4 gap-4"
      >
        {heroImpactMetrics.map((metric) => (
          <Link
            key={metric.label}
            to={metric.to}
            className="glass-card p-5 border border-retro-black/10 dark:border-white/10 hover:border-retro-orange/40 transition-colors group"
          >
            <div className="text-3xl md:text-4xl font-extrabold text-retro-orange tracking-tight mb-1">
              {metric.value}
            </div>
            <div className="text-sm font-bold text-retro-black dark:text-white">{metric.label}</div>
            <div className="text-xs text-retro-gray/80 dark:text-white/60 mt-0.5">{metric.sublabel}</div>
          </Link>
        ))}
      </motion.section>

      {/* Selected work */}
      <motion.section
        aria-labelledby="selected-work"
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <div className="flex items-end justify-between gap-4 mb-6">
          <h2 id="selected-work" className="text-2xl md:text-3xl font-extrabold text-retro-black dark:text-white tracking-tight">
            Selected work
          </h2>
          <Link to="/projects" className="text-sm font-bold text-retro-orange hover:underline shrink-0">
            All {featuredProjects.length} projects →
          </Link>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {homeProjects.map((project) => (
            <article
              key={project.title}
              className="glass-card p-6 border border-retro-black/10 dark:border-white/10 hover:border-retro-orange/30 transition-colors flex flex-col gap-4"
            >
              <div className="flex items-start justify-between gap-3">
                <h3 className="text-xl font-extrabold text-retro-black dark:text-white">{project.title}</h3>
                <div className="flex items-center gap-3 shrink-0 pt-1">
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${project.title} source on GitHub`}
                      className="text-retro-gray/80 dark:text-white/60 hover:text-retro-orange"
                    >
                      <GitHubIcon className="w-5 h-5" />
                    </a>
                  )}
                  {project.link && (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${project.title} live app`}
                      className="text-retro-gray/80 dark:text-white/60 hover:text-retro-orange"
                    >
                      <ExternalLinkIcon className="w-5 h-5" />
                    </a>
                  )}
                </div>
              </div>
              <p className="text-sm text-retro-gray dark:text-white/70 leading-relaxed flex-grow">
                {project.description}
              </p>
              <div className="flex flex-wrap gap-1.5">
                {project.tech.slice(0, 4).map((t) => (
                  <TechBadge key={t} name={t} interactive={false} />
                ))}
              </div>
            </article>
          ))}
        </div>
      </motion.section>

      {/* Latest writing: hidden until the first post is published */}
      {posts.length > 0 && (
        <motion.section
          aria-labelledby="latest-writing"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-end justify-between gap-4 mb-6">
            <h2 id="latest-writing" className="text-2xl md:text-3xl font-extrabold text-retro-black dark:text-white tracking-tight">
              Latest writing
            </h2>
            <Link to="/blog" className="text-sm font-bold text-retro-orange hover:underline shrink-0">
              All posts →
            </Link>
          </div>
          <ul className="grid md:grid-cols-2 gap-6">
            {posts.slice(0, 2).map((post) => (
              <li key={post.slug}>
                <Link
                  to={`/blog/${post.slug}`}
                  className="glass-card p-6 border border-retro-black/10 dark:border-white/10 hover:border-retro-orange/30 transition-colors flex flex-col gap-2 h-full group"
                >
                  <span className="text-sm text-retro-gray/80 dark:text-white/60">
                    <time dateTime={post.date}>{formatPostDate(post.date)}</time> · {post.readingMinutes} min read
                  </span>
                  <span className="text-xl font-extrabold text-retro-black dark:text-white group-hover:text-retro-orange transition-colors">
                    {post.title}
                  </span>
                  <span className="text-sm text-retro-gray dark:text-white/70 leading-relaxed">{post.description}</span>
                </Link>
              </li>
            ))}
          </ul>
        </motion.section>
      )}
    </div>
  );
};
