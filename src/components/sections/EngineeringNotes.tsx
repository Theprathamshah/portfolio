import { motion } from 'framer-motion';
import { engineeringNotes } from '@/data/portfolio';
import { ExternalLinkIcon } from '../ui/Icons';

export const EngineeringNotes = () => {
  return (
    <section aria-labelledby="engineering-notes-heading" className="w-full space-y-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <span className="text-[10px] uppercase tracking-[0.3em] font-extrabold text-retro-orange">
            How I Solve Problems
          </span>
          <h3
            id="engineering-notes-heading"
            className="text-2xl md:text-3xl font-extrabold text-retro-black dark:text-white mt-1"
          >
            Engineering <span className="text-retro-orange text-glow">Deep-Dives</span>
          </h3>
        </div>
        <p className="text-sm text-retro-gray dark:text-white/60 font-medium max-w-md">
          Concrete bottlenecks, architectural trade-offs, and upstream open-source fixes.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {engineeringNotes.map((note, idx) => (
          <motion.article
            key={note.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: idx * 0.08 }}
            className="glass-card glass-card-hover p-6 flex flex-col justify-between border border-retro-black/10 dark:border-white/10"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-retro-orange/10 text-retro-orange border border-retro-orange/20">
                  {note.tag}
                </span>
                <span className="text-xs font-extrabold text-emerald-600 dark:text-emerald-400">
                  {note.metric}
                </span>
              </div>

              <h4 className="text-lg font-extrabold text-retro-black dark:text-white mb-2 leading-snug">
                {note.title}
              </h4>

              <p className="text-xs text-retro-gray dark:text-white/65 font-medium leading-relaxed mb-4">
                {note.summary}
              </p>

              <ul className="space-y-2 mb-5">
                {note.bullets.map((bullet) => (
                  <li
                    key={bullet}
                    className="flex items-start gap-2 text-xs text-retro-gray dark:text-white/75 font-medium leading-relaxed"
                  >
                    <span className="text-retro-orange font-extrabold mt-0.5 shrink-0">→</span>
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>

            {note.link && note.linkLabel && (
              <a
                href={note.link}
                target="_blank"
                rel="noopener noreferrer"
                className="pt-3 border-t border-retro-black/10 dark:border-white/5 text-xs font-extrabold text-retro-orange hover:underline inline-flex items-center gap-1.5"
              >
                {note.linkLabel}
                <ExternalLinkIcon className="w-3.5 h-3.5" />
              </a>
            )}
          </motion.article>
        ))}
      </div>
    </section>
  );
};
