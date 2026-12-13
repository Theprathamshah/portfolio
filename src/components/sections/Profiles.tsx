import { GitHubIcon, LeetCodeIcon, ExternalLinkIcon } from '../ui/Icons';
import { leetcodeStats, openSourceContributions, profiles } from '@/data/portfolio';
import { ContributionGraph } from '../ui/ContributionGraph';
import type { ProfileCard } from '@/types';

const GitHubCard = ({ profile }: { profile: ProfileCard }) => (
  <div className="glass-card p-6 md:p-8 border border-retro-black/10 dark:border-white/10">
    <div className="flex items-center justify-between mb-6">
      <div className="flex items-center gap-3">
        <GitHubIcon className="w-6 h-6 text-retro-black dark:text-white" />
        <h2 className="text-xl md:text-2xl font-extrabold text-retro-black dark:text-white">GitHub</h2>
      </div>
      <a
        href={profile.link}
        target="_blank"
        rel="noopener noreferrer"
        className="text-sm text-retro-orange flex items-center gap-1 hover:underline font-bold"
      >
        @{profile.username} <ExternalLinkIcon className="w-3.5 h-3.5" />
      </a>
    </div>
    <ContributionGraph username={profile.username} />
    <p className="text-sm text-retro-gray dark:text-white/70 mt-3">Contributions in the last year</p>
  </div>
);

const LeetCodeCard = ({ profile }: { profile: ProfileCard }) => {
  const { solved, easy, medium, hard } = leetcodeStats;

  return (
    <div className="glass-card p-6 md:p-8 border border-retro-black/10 dark:border-white/10">
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-3">
          <LeetCodeIcon className="w-6 h-6 text-retro-black dark:text-white" />
          <h2 className="text-xl md:text-2xl font-extrabold text-retro-black dark:text-white">LeetCode</h2>
        </div>
        <a
          href={profile.link}
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm text-retro-orange flex items-center gap-1 hover:underline font-bold"
        >
          @{profile.username} <ExternalLinkIcon className="w-3.5 h-3.5" />
        </a>
      </div>

      <dl className="grid grid-cols-2 gap-6">
        <div>
          <dt className="text-sm text-retro-gray dark:text-white/70">Contest rating</dt>
          <dd className="text-3xl font-extrabold text-retro-orange">{leetcodeStats.rating.toLocaleString('en-US')}</dd>
          <dd className="text-sm text-retro-gray dark:text-white/70">
            {leetcodeStats.tier} · {leetcodeStats.topPercentage}
          </dd>
        </div>
        <div>
          <dt className="text-sm text-retro-gray dark:text-white/70">Problems solved</dt>
          <dd className="text-3xl font-extrabold text-retro-black dark:text-white">{solved.toLocaleString('en-US')}+</dd>
          <dd className="text-sm text-retro-gray dark:text-white/70">
            {easy} easy · {medium} medium · {hard} hard
          </dd>
        </div>
      </dl>
    </div>
  );
};

const ChessCard = ({ profile }: { profile: ProfileCard }) => (
  <a
    href={profile.link}
    target="_blank"
    rel="noopener noreferrer"
    className="glass-card p-6 md:p-8 border border-retro-black/10 dark:border-white/10 hover:border-retro-orange/30 transition-colors block group h-full"
  >
    <div className="flex items-center justify-between mb-3">
      <h2 className="text-xl md:text-2xl font-extrabold text-retro-black dark:text-white">
        <span aria-hidden="true">♞ </span>Chess
      </h2>
      <span className="text-sm text-retro-orange flex items-center gap-1 group-hover:underline font-bold">
        @{profile.username} <ExternalLinkIcon className="w-3.5 h-3.5" />
      </span>
    </div>
    <p className="text-retro-gray dark:text-white/70">{profile.description}</p>
  </a>
);

export const Profiles = () => {
  const githubProfile = profiles.find((p) => p.platform === 'GitHub');
  const leetcodeProfile = profiles.find((p) => p.platform === 'LeetCode');
  const chessProfile = profiles.find((p) => p.platform === 'Chess.com');

  return (
    <div className="w-full max-w-6xl mx-auto">
      <header className="mb-12">
        <h1 className="text-4xl md:text-5xl font-extrabold text-retro-black dark:text-white tracking-tight mb-4">
          Achievements
        </h1>
        <p className="text-lg text-retro-gray dark:text-white/70 leading-relaxed max-w-2xl">
          Merged contributions to Spring Cloud AWS and CNCF Backstage, competitive programming, and chess.
        </p>
      </header>

      <section aria-labelledby="open-source" className="glass-card p-6 md:p-8 border border-retro-black/10 dark:border-white/10 mb-6">
        <h2 id="open-source" className="text-xl md:text-2xl font-extrabold text-retro-black dark:text-white mb-1">
          Open source
        </h2>
        <p className="text-sm text-retro-gray dark:text-white/70 mb-6">Contributions merged upstream.</p>
        <ul className="grid sm:grid-cols-2 gap-x-8 gap-y-6">
          {openSourceContributions.map((item) => (
            <li key={item.project}>
              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 mb-1.5">
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-extrabold text-retro-black dark:text-white hover:text-retro-orange inline-flex items-center gap-1.5"
                >
                  {item.project}
                  <ExternalLinkIcon className="w-3.5 h-3.5" />
                </a>
                <span className="text-sm font-semibold text-emerald-700 dark:text-emerald-400">{item.badge}</span>
              </div>
              <p className="text-sm text-retro-gray dark:text-white/70 leading-relaxed">{item.description}</p>
            </li>
          ))}
        </ul>
      </section>

      <div className="grid md:grid-cols-2 gap-6 items-start">
        {githubProfile && <GitHubCard profile={githubProfile} />}
        <div className="flex flex-col gap-6">
          {leetcodeProfile && <LeetCodeCard profile={leetcodeProfile} />}
          {chessProfile && <ChessCard profile={chessProfile} />}
        </div>
      </div>
    </div>
  );
};
