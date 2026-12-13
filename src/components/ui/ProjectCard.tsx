import type { Project } from '@/types';
import { GitHubIcon, ExternalLinkIcon } from './Icons';
import { TechBadge } from './TechBadge';

interface ProjectCardProps {
  project: Project;
  onSelect: (project: Project) => void;
}

/** Cards show the first few technologies; the full list is in the case study. */
const MAX_CARD_BADGES = 4;

const Blueprint = ({ blueprint }: { blueprint: NonNullable<Project['blueprint']> }) => (
  <div className="h-full w-full p-5 flex flex-col justify-center gap-3 bg-retro-black/[0.03] dark:bg-white/[0.03]">
    <div className="flex items-baseline justify-between gap-3">
      <p className="text-sm font-semibold text-retro-gray dark:text-white/70">{blueprint.subtitle}</p>
      {blueprint.metric && <p className="text-sm font-bold text-retro-orange shrink-0">{blueprint.metric}</p>}
    </div>
    <ol className="flex flex-wrap items-center gap-1.5" aria-label="Architecture flow">
      {blueprint.flow.map((step, i) => (
        <li key={step} className="flex items-center gap-1.5">
          <span className="px-2.5 py-1 rounded-md text-xs font-semibold bg-retro-paper dark:bg-white/10 text-retro-black dark:text-white border border-retro-black/10 dark:border-white/15">
            {step}
          </span>
          {i < blueprint.flow.length - 1 && (
            <span className="text-retro-gray/80 dark:text-white/50 text-xs" aria-hidden="true">
              →
            </span>
          )}
        </li>
      ))}
    </ol>
  </div>
);

export const ProjectCard = ({ project, onSelect }: ProjectCardProps) => {
  const extraTech = project.tech.length - MAX_CARD_BADGES;

  return (
    <article className="group flex flex-col h-full glass-card overflow-hidden border border-retro-black/10 dark:border-white/10 hover:border-retro-orange/30 transition-colors">
      <button
        type="button"
        onClick={() => onSelect(project)}
        className="relative h-48 w-full overflow-hidden border-b border-retro-black/10 dark:border-white/10 text-left cursor-pointer"
        aria-label={`Open case study for ${project.title}`}
      >
        {project.image ? (
          <img
            src={project.image}
            alt={`Screenshot of ${project.title}`}
            width={800}
            height={480}
            loading="lazy"
            className="w-full h-full object-cover object-top"
          />
        ) : project.blueprint ? (
          <Blueprint blueprint={project.blueprint} />
        ) : null}
      </button>

      <div className="p-6 flex flex-col flex-grow">
        <div className="flex justify-between items-start gap-3 mb-3">
          <h3 className="text-xl font-extrabold text-retro-black dark:text-white">{project.title}</h3>
          <div className="flex gap-3 shrink-0 pt-1">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-retro-gray/80 dark:text-white/60 hover:text-retro-orange"
                aria-label={`${project.title} source on GitHub`}
              >
                <GitHubIcon className="w-5 h-5" />
              </a>
            )}
            {project.link && (
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="text-retro-gray/80 dark:text-white/60 hover:text-retro-orange"
                aria-label={`${project.title} live app`}
              >
                <ExternalLinkIcon className="w-5 h-5" />
              </a>
            )}
          </div>
        </div>

        <p className="text-sm text-retro-gray dark:text-white/70 leading-relaxed mb-3">{project.description}</p>
        {project.impact && (
          <p className="text-sm font-semibold text-retro-black dark:text-white mb-4">{project.impact}</p>
        )}

        <div className="mt-auto flex flex-wrap items-center gap-1.5 mb-4">
          {project.tech.slice(0, MAX_CARD_BADGES).map((t) => (
            <TechBadge key={t} name={t} interactive={false} />
          ))}
          {extraTech > 0 && <span className="text-xs text-retro-gray/80 dark:text-white/60">+{extraTech} more</span>}
        </div>

        <button
          type="button"
          onClick={() => onSelect(project)}
          className="self-start text-sm font-bold text-retro-orange hover:underline cursor-pointer"
        >
          Read the case study →
        </button>
      </div>
    </article>
  );
};
