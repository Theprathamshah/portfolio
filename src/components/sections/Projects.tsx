import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { featuredProjects } from '@/data/portfolio';
import { postsForProject } from '@/data/blog';
import { Link } from 'react-router-dom';
import { Project } from '@/types';
import { ProjectCard } from '../ui/ProjectCard';
import { TechBadge } from '../ui/TechBadge';
import { CloseIcon, ExternalLinkIcon, GitHubIcon } from '../ui/Icons';
import { EngineeringNotes } from './EngineeringNotes';
import { useFocusTrap } from '@/hooks/useFocusTrap';

export const Projects = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  useFocusTrap(dialogRef, selectedProject !== null);

  useEffect(() => {
    if (!selectedProject) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedProject]);

  return (
    <section id="projects" className="w-full max-w-6xl mx-auto space-y-16">
      <div>
        <div className="text-center mb-16 select-none">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-block px-4 py-1 rounded-full bg-retro-black/5 dark:bg-white/5 text-[10px] font-bold text-retro-orange border border-retro-black/10 dark:border-white/10 mb-4 uppercase tracking-[0.2em]"
          >
            Featured Work
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-3xl md:text-5xl font-extrabold text-retro-black dark:text-white mb-6 leading-tight tracking-tight"
          >
            Featured <span className="text-retro-orange text-glow">Engineering</span> Projects
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-lg text-retro-gray dark:text-white/50 max-w-2xl mx-auto font-medium"
          >
            Production distributed systems, high-concurrency gateways, and browser-native WebAssembly builds—click any project for architecture & trade-offs.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {featuredProjects.map((project, index) => (
            <ProjectCard
              key={project.title}
              project={project}
              index={index}
              onSelect={setSelectedProject}
            />
          ))}
        </div>
      </div>

      <EngineeringNotes />

      {/* Structured Case Study Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
          >
            <motion.div
              ref={dialogRef}
              tabIndex={-1}
              initial={{ opacity: 0, scale: 0.95, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 16 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl outline-none bg-retro-paper dark:bg-retro-dark border border-retro-black/10 dark:border-white/10 rounded-2xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col"
            >
              {selectedProject.image && (
                <div className="relative h-52 w-full bg-retro-black/5 dark:bg-white/5 border-b border-retro-black/10 dark:border-white/10 shrink-0">
                  <img
                    src={selectedProject.image}
                    alt={selectedProject.title}
                    className="w-full h-full object-cover"
                  />
                  <button
                    type="button"
                    onClick={() => setSelectedProject(null)}
                    aria-label="Close project details"
                    className="absolute top-3 right-3 p-2 rounded-full bg-black/60 text-white hover:bg-black/80 transition-colors cursor-pointer"
                  >
                    <CloseIcon className="w-5 h-5" />
                  </button>
                </div>
              )}

              <div className="p-6 md:p-8 overflow-y-auto space-y-5">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h2 id="project-modal-title" className="text-2xl font-extrabold text-retro-black dark:text-white">
                      {selectedProject.title}
                    </h2>
                    {selectedProject.blueprint && (
                      <p className="text-xs font-bold text-retro-orange mt-1">
                        {selectedProject.blueprint.metric} • {selectedProject.blueprint.subtitle}
                      </p>
                    )}
                  </div>
                  {!selectedProject.image && (
                    <button
                      type="button"
                      onClick={() => setSelectedProject(null)}
                      aria-label="Close project details"
                      className="p-2 rounded-full bg-retro-black/5 dark:bg-white/5 text-retro-gray dark:text-white/70 cursor-pointer"
                    >
                      <CloseIcon className="w-5 h-5" />
                    </button>
                  )}
                </div>

                {selectedProject.caseStudy ? (
                  <div className="space-y-4">
                    <div>
                      <h3 className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-retro-orange mb-1">
                        Problem
                      </h3>
                      <p className="text-sm text-retro-gray dark:text-white/80 leading-relaxed font-medium">
                        {selectedProject.caseStudy.problem}
                      </p>
                    </div>

                    <div>
                      <h3 className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-retro-orange mb-1.5">
                        Architecture & Implementation
                      </h3>
                      <ul className="space-y-2">
                        {selectedProject.caseStudy.architecture.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2 text-sm text-retro-gray dark:text-white/80 leading-relaxed font-medium"
                          >
                            <span className="text-retro-orange font-extrabold mt-0.5 shrink-0">→</span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h3 className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-retro-orange mb-1">
                        Key Trade-off
                      </h3>
                      <p className="text-sm text-retro-gray dark:text-white/80 leading-relaxed font-medium">
                        {selectedProject.caseStudy.tradeoff}
                      </p>
                    </div>

                    <div className="p-3.5 rounded-xl bg-retro-orange/10 border border-retro-orange/20">
                      <div className="text-[10px] font-extrabold uppercase tracking-wider text-retro-orange mb-1">
                        Outcome
                      </div>
                      <p className="text-sm font-bold text-retro-black dark:text-white">
                        {selectedProject.caseStudy.outcome}
                      </p>
                    </div>
                  </div>
                ) : (
                  <p className="text-sm md:text-base text-retro-gray dark:text-white/80 leading-relaxed font-medium">
                    {selectedProject.longDescription}
                  </p>
                )}

                {postsForProject(selectedProject.title).length > 0 && (
                  <div className="p-3.5 rounded-xl border border-retro-black/10 dark:border-white/10">
                    <div className="text-sm font-bold text-retro-black dark:text-white mb-1.5">Read the write-up</div>
                    <ul className="space-y-1">
                      {postsForProject(selectedProject.title).map((post) => (
                        <li key={post.slug}>
                          <Link to={`/blog/${post.slug}`} className="text-sm font-semibold text-retro-orange hover:underline">
                            {post.title} →
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="flex flex-wrap gap-2">
                  {selectedProject.tech.map((skill) => (
                    <TechBadge key={skill} name={skill} interactive={false} />
                  ))}
                </div>

                {(selectedProject.github || selectedProject.link) && (
                  <div className="flex flex-wrap gap-3 pt-4 border-t border-retro-black/10 dark:border-white/10">
                    {selectedProject.github && (
                      <a
                        href={selectedProject.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-4 py-2.5 rounded-full bg-retro-black/5 dark:bg-white/5 hover:border-retro-orange/40 border border-retro-black/10 dark:border-white/10 text-xs font-bold text-retro-black dark:text-white inline-flex items-center gap-2 transition-colors"
                      >
                        <GitHubIcon className="w-4 h-4" />
                        View Source on GitHub
                      </a>
                    )}
                    {selectedProject.link && (
                      <a
                        href={selectedProject.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-4 py-2.5 rounded-full bg-gradient-to-r from-retro-orange to-retro-rust text-white text-xs font-bold inline-flex items-center gap-2"
                      >
                        <ExternalLinkIcon className="w-4 h-4" />
                        Open Live App
                      </a>
                    )}
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
