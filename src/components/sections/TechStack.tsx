import { skills } from '@/data/portfolio';
import type { Skill } from '@/types';

const SkillList = ({ title, intro, items }: { title: string; intro: string; items: Skill[] }) => (
  <section aria-labelledby={`skills-${title}`} className="glass-card p-6 md:p-8 border border-retro-black/10 dark:border-white/10">
    <h2 id={`skills-${title}`} className="text-xl font-extrabold text-retro-black dark:text-white mb-1">
      {title}
    </h2>
    <p className="text-sm text-retro-gray dark:text-white/70 mb-5">{intro}</p>
    <dl className="divide-y divide-retro-black/10 dark:divide-white/10">
      {items.map((skill) => (
        <div key={skill.name} className="py-3 grid sm:grid-cols-[11rem_1fr] gap-x-6 gap-y-0.5">
          <dt className="font-bold text-retro-black dark:text-white">{skill.name}</dt>
          <dd className="text-sm text-retro-gray dark:text-white/70 leading-relaxed">{skill.usedIn}</dd>
        </div>
      ))}
    </dl>
  </section>
);

export const TechStack = () => (
  <div className="w-full max-w-4xl mx-auto py-6">
    <header className="mb-10">
      <h1 className="text-4xl md:text-5xl font-extrabold text-retro-black dark:text-white tracking-tight mb-4">
        Tech stack
      </h1>
      <p className="text-lg text-retro-gray dark:text-white/70 leading-relaxed max-w-2xl">
        What I've used, and where. Production means it ran in the day job; projects means personal work or open source.
      </p>
    </header>

    <div className="flex flex-col gap-6">
      <SkillList title="Production" intro="Used in production at Elevation Services and earlier roles." items={skills.production} />
      <SkillList title="Projects and open source" intro="Used in personal projects and upstream contributions." items={skills.projects} />

      <section aria-labelledby="practices" className="px-1">
        <h2 id="practices" className="text-xl font-extrabold text-retro-black dark:text-white mb-3">
          Practices
        </h2>
        <ul className="flex flex-wrap gap-x-6 gap-y-2 text-retro-gray dark:text-white/70">
          {skills.practices.map((p) => (
            <li key={p} className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-retro-orange shrink-0" aria-hidden="true" />
              {p}
            </li>
          ))}
        </ul>
      </section>
    </div>
  </div>
);
