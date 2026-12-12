import { motion } from 'framer-motion';
import { Project } from '@/types';
import { GitHubIcon, ExternalLinkIcon } from './Icons';
import { TechBadge } from './TechBadge';

interface ProjectCardProps {
  project: Project;
  index: number;
  onSelect: (project: Project) => void;
}

export const ProjectCard = ({ project, index, onSelect }: ProjectCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group relative flex flex-col h-full glass-card glass-card-hover overflow-hidden"
    >
      {/* Project Visual Preview or Architecture Blueprint */}
      <button
        type="button"
        onClick={() => onSelect(project)}
        className="relative h-52 w-full overflow-hidden bg-retro-black/5 dark:bg-white/5 border-b border-retro-black/10 dark:border-white/5 text-left focus:outline-none cursor-pointer"
        aria-label={`Open case study for ${project.title}`}
      >
        {project.blueprint ? (
          <div className="h-full w-full p-5 flex flex-col justify-between bg-gradient-to-br from-retro-orange/10 via-retro-cream to-retro-purple/10 dark:from-retro-orange/15 dark:via-retro-black dark:to-retro-purple/15">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-retro-orange px-2.5 py-1 rounded-full bg-retro-orange/10 border border-retro-orange/20">
                Production Architecture
              </span>
              <span className="text-sm font-extrabold text-emerald-600 dark:text-emerald-400">
                {project.blueprint.metric}
              </span>
            </div>

            <div className="my-auto">
              <p className="text-xs font-bold text-retro-gray dark:text-white/60 mb-2.5">
                {project.blueprint.subtitle}
              </p>
              <div className="flex flex-wrap items-center gap-1.5">
                {project.blueprint.flow.map((step, i) => (
                  <div key={step} className="flex items-center gap-1.5">
                    <span className="px-2.5 py-1 rounded-lg text-[10px] font-extrabold bg-white/80 dark:bg-white/10 text-retro-black dark:text-white border border-retro-black/10 dark:border-white/15 shadow-sm">
                      {step}
                    </span>
                    {i < project.blueprint!.flow.length - 1 && (
                      <span className="text-retro-orange font-extrabold text-xs">→</span>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div className="text-[10px] font-bold text-retro-gray/70 dark:text-white/45 uppercase tracking-wider">
              Click to inspect architecture & trade-offs
            </div>
          </div>
        ) : project.image ? (
          <div className="relative h-full w-full">
            {project.link && (
              <div className="absolute top-0 left-0 right-0 h-6 bg-black/40 backdrop-blur-sm z-20 flex items-center px-3 gap-1.5 border-b border-white/5">
                <div className="w-2.5 h-2.5 rounded-full bg-red-400/80" />
                <div className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
                <div className="w-2.5 h-2.5 rounded-full bg-emerald-400/80" />
                <div className="ml-2 px-2 py-0.5 rounded text-[10px] bg-white/10 text-white/80 truncate max-w-[150px] font-bold">
                  {project.link.replace('https://', '')}
                </div>
              </div>
            )}
            <img
              src={project.image}
              alt={project.title}
              width={800}
              height={480}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
              <p className="text-white text-xs font-bold backdrop-blur-sm bg-black/30 px-3 py-1.5 rounded-full">
                {project.link ? 'View Case Study & Live App' : 'Read Technical Case Study'}
              </p>
            </div>
          </div>
        ) : (
          <div className="h-full w-full flex items-center justify-center bg-retro-orange/5">
            <svg className="w-10 h-10 text-retro-orange/20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
            </svg>
          </div>
        )}
      </button>

      <div className="p-6 flex flex-col flex-grow select-none">
        <div className="flex justify-between items-start gap-3 mb-4">
          <button
            type="button"
            onClick={() => onSelect(project)}
            className="text-left focus:outline-none cursor-pointer"
          >
            <h2 className="text-xl font-extrabold text-retro-black dark:text-white group-hover:text-retro-orange transition-colors">
              {project.title}
            </h2>
          </button>
          <div className="flex gap-2 shrink-0">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-full bg-retro-black/5 dark:bg-white/5 text-retro-gray/80 dark:text-white/70 hover:text-retro-orange hover:bg-retro-black/10 dark:hover:bg-white/10 transition-all border border-retro-black/10 dark:border-white/10 hover:border-retro-orange/30"
                aria-label="View Source"
              >
                <GitHubIcon className="w-5 h-5" />
              </a>
            )}
            {project.link && (
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-full bg-retro-black/5 dark:bg-white/5 text-retro-gray/80 dark:text-white/70 hover:text-retro-orange hover:bg-retro-black/10 dark:hover:bg-white/10 transition-all border border-retro-black/10 dark:border-white/10 hover:border-retro-orange/30"
                aria-label="Live Demo"
              >
                <ExternalLinkIcon className="w-5 h-5" />
              </a>
            )}
          </div>
        </div>

        <p className="text-sm text-retro-gray dark:text-white/75 mb-5 leading-relaxed font-medium">
          {project.description}
        </p>

        {project.impact && (
          <div className="mb-5 p-3 rounded-xl bg-retro-orange/5 border border-retro-orange/15">
            <p className="text-xs font-bold text-retro-orange flex items-center gap-2">
              <span className="relative flex h-1.5 w-1.5 shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-retro-orange opacity-40"></span>
                <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-retro-orange"></span>
              </span>
              <span>{project.impact}</span>
            </p>
          </div>
        )}

        <div className="mt-auto flex flex-wrap gap-2 mb-4">
          {project.tech.map((skill) => (
            <TechBadge key={skill} name={skill} interactive={true} />
          ))}
        </div>

        <button
          type="button"
          onClick={() => onSelect(project)}
          className="text-xs font-extrabold text-retro-orange hover:underline inline-flex items-center gap-1 self-start pt-2 border-t border-retro-black/5 dark:border-white/5 w-full cursor-pointer"
        >
          Read Case Study & Trade-offs →
        </button>
      </div>
    </motion.div>
  );
};
