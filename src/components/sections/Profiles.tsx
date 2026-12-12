import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { GitHubIcon, LeetCodeIcon, ExternalLinkIcon } from '../ui/Icons';
import { leetcodeFallback, openSourceContributions, profiles } from '@/data/portfolio';
import { useGitHubData } from '@/hooks/useGitHubData';
import { useTheme } from '@/context/ThemeContext';
import type { ProfileCard } from '@/types';

interface LeetCodeApiResponse {
  totalSolved?: number;
  easySolved?: number;
  mediumSolved?: number;
  hardSolved?: number;
  ranking?: number;
  matchedUserStats?: {
    acSubmissionNum?: Array<{ difficulty: string; count: number }>;
  };
}

interface ChessApiResponse {
  chess_blitz?: { last?: { rating?: number }; best?: { rating?: number } };
  chess_rapid?: { last?: { rating?: number } };
  chess_bullet?: { last?: { rating?: number } };
  tactics?: { highest?: { rating?: number } };
}

const GitHubCard = ({ profile }: { profile: ProfileCard }) => {
  const { repos, followers, following, loading, error } = useGitHubData(profile.username);
  const { theme } = useTheme();

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="glass-card p-6 md:p-8 hover:border-retro-orange/30 dark:hover:border-white/15 transition-all duration-300 h-full"
    >
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-lg bg-retro-black/5 dark:bg-white/5 border border-retro-black/5 dark:border-white/5">
            <GitHubIcon className="w-6 h-6 text-retro-gray dark:text-white/70" />
          </div>
          <h2 className="text-2xl font-extrabold text-retro-black dark:text-white">
            GitHub Contributions
          </h2>
        </div>
        <motion.a
          href={profile.link}
          target="_blank"
          rel="noopener noreferrer"
          whileHover={{ scale: 1.05 }}
          className="text-sm text-retro-orange flex items-center gap-1 hover:underline font-bold"
        >
          Visit <ExternalLinkIcon className="w-3.5 h-3.5" />
        </motion.a>
      </div>

      <div className="mb-6 p-4 bg-retro-paper dark:bg-retro-gray/20 rounded-lg border border-retro-black/5 dark:border-white/5">
        <div className="w-full overflow-x-auto bg-retro-offWhite dark:bg-black rounded-lg p-4 min-h-[150px] flex items-center justify-center">
          {loading ? (
            <div className="flex flex-col items-center gap-2 text-retro-gray dark:text-white/60">
              <div className="w-8 h-8 border-2 border-retro-black/20 border-t-retro-black/60 dark:border-white/20 dark:border-t-white/60 rounded-full animate-spin"></div>
              <p className="text-sm">Loading contribution graph...</p>
            </div>
          ) : error ? (
            <div className="flex flex-col items-center gap-2 text-retro-gray dark:text-white/60">
              <p className="text-sm">Unable to load contribution graph</p>
              <a
                href={profile.link}
                target="_blank"
                rel="noopener noreferrer"
                className="text-retro-orange hover:underline text-xs"
              >
                View on GitHub →
              </a>
            </div>
          ) : (
            <img
              src={`https://github-contributions-api.jogruber.de/v4/${profile.username}?no-total=true&no-legend=true&format=svg&theme=${theme === 'dark' ? 'github-dark' : 'github-light'}`}
              alt="GitHub Contribution Graph"
              className="w-full h-auto"
              onError={(e) => {
                (e.target as HTMLImageElement).src = `https://ghchart.rshah.org/${profile.username}?colors=161b22,0e4429,006d32,26a641,39d353`;
              }}
            />
          )}
        </div>
        <p className="text-sm text-retro-gray dark:text-white/60 mt-3 text-center">
          Contributions in the last year
        </p>
      </div>

      <div className="grid grid-cols-3 gap-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="glass-card p-4 text-center hover:border-retro-orange/30 dark:hover:border-white/20 transition-all duration-300"
        >
          <div className="text-2xl font-extrabold text-retro-black dark:text-white mb-1">
            {loading ? '...' : error ? '—' : repos}
          </div>
          <div className="text-xs text-retro-gray dark:text-white/75 font-medium">Repositories</div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="glass-card p-4 text-center hover:border-retro-orange/30 dark:hover:border-white/20 transition-all duration-300"
        >
          <div className="text-2xl font-extrabold text-retro-black dark:text-white mb-1">
            {loading ? '...' : error ? '—' : followers}
          </div>
          <div className="text-xs text-retro-gray dark:text-white/75 font-medium">Followers</div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="glass-card p-4 text-center hover:border-white/20 transition-all duration-300"
        >
          <div className="text-2xl font-bold text-retro-black dark:text-white mb-1">
            {loading ? '...' : error ? '—' : following}
          </div>
          <div className="text-xs text-retro-gray dark:text-retro-paper/60">Following</div>
        </motion.div>
      </div>
    </motion.div>
  );
};

const LeetCodeCard = ({ profile }: { profile: ProfileCard }) => {
  const [data, setData] = useState<LeetCodeApiResponse | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const controller = new AbortController();
    const primary = `https://alfa-leetcode-api.onrender.com/${profile.username}/profile`;
    const fallback = `https://leetcode-stats-api.herokuapp.com/${profile.username}`;
    setLoading(true);

    const fetchData = async () => {
      try {
        const res = await fetch(primary, { signal: controller.signal });
        if (!res.ok) throw new Error('primary_failed');
        const json: LeetCodeApiResponse = await res.json();
        setData(json);
        setLoading(false);
        return;
      } catch (err: unknown) {
        if (err instanceof Error && err.name === 'AbortError') return;
        try {
          const res2 = await fetch(fallback, { signal: controller.signal });
          if (!res2.ok) throw new Error('fallback_failed');
          const json2: LeetCodeApiResponse = await res2.json();
          setData(json2);
          setLoading(false);
        } catch (err2: unknown) {
          if (err2 instanceof Error && err2.name === 'AbortError') return;
          setLoading(false);
        }
      }
    };

    fetchData();

    return () => controller.abort();
  }, [profile.username]);

  const liveSolved = data?.totalSolved ?? null;
  const displayedSolved =
    liveSolved && liveSolved >= leetcodeFallback.solved
      ? liveSolved
      : leetcodeFallback.solved;

  const liveEasy =
    data?.easySolved ??
    data?.matchedUserStats?.acSubmissionNum?.find((d) => d.difficulty === 'Easy')?.count ??
    null;
  const liveMedium =
    data?.mediumSolved ??
    data?.matchedUserStats?.acSubmissionNum?.find((d) => d.difficulty === 'Medium')?.count ??
    null;
  const liveHard =
    data?.hardSolved ??
    data?.matchedUserStats?.acSubmissionNum?.find((d) => d.difficulty === 'Hard')?.count ??
    null;

  const easy = liveEasy && liveEasy >= leetcodeFallback.easy ? liveEasy : leetcodeFallback.easy;
  const medium = liveMedium && liveMedium >= leetcodeFallback.medium ? liveMedium : leetcodeFallback.medium;
  const hard = liveHard && liveHard >= leetcodeFallback.hard ? liveHard : leetcodeFallback.hard;

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: 0.1 }}
      className="glass-card p-6 md:p-8 hover:border-retro-orange/30 dark:hover:border-white/15 transition-all duration-300"
    >
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-lg bg-retro-black/5 dark:bg-white/5 border border-retro-black/5 dark:border-white/5">
            <LeetCodeIcon className="w-6 h-6 text-retro-gray dark:text-white/70" />
          </div>
          <div>
            <h2 className="text-xl md:text-2xl font-extrabold text-retro-black dark:text-white">
              LeetCode
            </h2>
            <span className="inline-block text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-full bg-retro-orange/10 text-retro-orange border border-retro-orange/20 mt-0.5">
              {leetcodeFallback.tier} • {leetcodeFallback.topPercentage}
            </span>
          </div>
        </div>
        <motion.a
          href={profile.link}
          target="_blank"
          rel="noopener noreferrer"
          whileHover={{ scale: 1.05 }}
          className="text-sm text-retro-orange flex items-center gap-1 hover:underline font-bold"
        >
          Visit <ExternalLinkIcon className="w-3.5 h-3.5" />
        </motion.a>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="glass-card p-4 text-center hover:border-retro-orange/30 dark:hover:border-white/20 transition-all duration-300">
          <div className="text-2xl font-extrabold text-retro-black dark:text-white mb-1">
            {loading ? `${leetcodeFallback.solved}+` : `${displayedSolved.toLocaleString()}+`}
          </div>
          <div className="text-xs text-retro-gray dark:text-white/75 font-medium">Problems Solved</div>
        </div>

        <div className="glass-card p-4 text-center hover:border-retro-orange/30 dark:hover:border-white/20 transition-all duration-300">
          <div className="text-2xl font-extrabold text-retro-orange mb-1">
            {leetcodeFallback.rating.toLocaleString()}
          </div>
          <div className="text-xs text-retro-gray dark:text-white/75 font-medium">Contest Rating</div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-2 mt-3 text-center text-xs font-bold">
        <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
          Easy: {easy}
        </div>
        <div className="p-2 rounded-lg bg-amber-500/10 text-amber-600 dark:text-amber-400">
          Med: {medium}
        </div>
        <div className="p-2 rounded-lg bg-red-500/10 text-red-600 dark:text-red-400">
          Hard: {hard}
        </div>
      </div>
    </motion.div>
  );
};

const ChessCard = ({ profile }: { profile: ProfileCard }) => {
  const [data, setData] = useState<ChessApiResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    const url = `https://api.chess.com/pub/player/${profile.username}/stats`;
    setLoading(true);
    setError(null);

    fetch(url, { signal: controller.signal })
      .then((res) => {
        if (!res.ok) throw new Error('Network response was not ok');
        return res.json() as Promise<ChessApiResponse>;
      })
      .then((json) => {
        setData(json);
        setLoading(false);
      })
      .catch((err: unknown) => {
        if (err instanceof Error && err.name === 'AbortError') return;
        setError(err instanceof Error ? err.message : 'Failed to fetch chess.com data');
        setLoading(false);
      });

    return () => controller.abort();
  }, [profile.username]);

  const blitz = data?.chess_blitz?.last?.rating ?? null;
  const rapid = data?.chess_rapid?.last?.rating ?? null;
  const bullet = data?.chess_bullet?.last?.rating ?? null;
  const tactics = data?.tactics?.highest?.rating ?? null;

  return (
    <motion.a
      href={profile.link}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: 0.1 }}
      className="glass-card glass-card-hover p-5 group block"
    >
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-retro-black/5 dark:bg-white/5 border border-retro-black/5 dark:border-white/5">
            <span className="text-retro-gray dark:text-white/70">♞</span>
          </div>
          <span className="font-bold text-retro-black dark:text-white">
            Chess (Strategy & Problem Solving)
          </span>
        </div>
        <span className="text-sm text-retro-orange flex items-center gap-1 group-hover:underline font-bold shrink-0">
          Visit <ExternalLinkIcon className="w-3.5 h-3.5" />
        </span>
      </div>

      <p className="text-sm text-retro-gray dark:text-white/70 mb-1">@{profile.username}</p>
      <p className="text-sm text-retro-gray dark:text-white/75 font-medium">
        {loading
          ? 'Loading chess stats...'
          : error
            ? profile.description
            : `Best blitz ${data?.chess_blitz?.best?.rating ?? '—'}`}
      </p>

      <div className="flex gap-6 mt-4 pt-4 border-t border-retro-black/5 dark:border-white/5">
        <div>
          <p className="font-extrabold text-retro-black dark:text-white">
            {loading ? '...' : error ? '—' : blitz ?? '—'}
          </p>
          <p className="text-xs text-retro-gray dark:text-white/70 font-medium">Blitz</p>
        </div>

        <div className="grid grid-cols-3 gap-4 flex-1">
          <div>
            <p className="font-extrabold text-retro-black dark:text-white">
              {loading ? '...' : error ? '—' : rapid ?? '—'}
            </p>
            <p className="text-xs text-retro-gray dark:text-white/70 font-medium">Rapid</p>
          </div>
          <div>
            <p className="font-extrabold text-retro-black dark:text-white">
              {loading ? '...' : error ? '—' : bullet ?? '—'}
            </p>
            <p className="text-xs text-retro-gray dark:text-white/70 font-medium">Bullet</p>
          </div>
          <div>
            <p className="font-extrabold text-retro-black dark:text-white">
              {loading ? '...' : error ? '—' : tactics ?? '—'}
            </p>
            <p className="text-xs text-retro-gray dark:text-white/70 font-medium">Tactics</p>
          </div>
        </div>
      </div>
    </motion.a>
  );
};

export const Profiles = () => {
  const githubProfile = profiles.find((p) => p.platform === 'GitHub');
  const leetcodeProfile = profiles.find((p) => p.platform === 'LeetCode');
  const chessProfile = profiles.find((p) => p.platform === 'Chess.com');

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ duration: 0.8 }}
      className="w-full max-w-6xl mx-auto"
    >
      <div className="mb-12 select-none">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="inline-block px-4 py-1 rounded-full bg-retro-black/5 dark:bg-white/5 text-[10px] font-bold text-retro-orange border border-retro-black/10 dark:border-white/10 mb-4 uppercase tracking-[0.2em]"
        >
          Track Record
        </motion.div>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-3xl md:text-5xl font-extrabold text-retro-black dark:text-white mb-4 leading-tight tracking-tight"
        >
          Technical <span className="text-retro-orange text-glow">Achievements</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="text-lg text-retro-gray dark:text-white/75 font-medium"
        >
          Open-source PRs in CNCF & Spring ecosystems, LeetCode Knight ranking, and strategy.
        </motion.p>
      </div>

      <div className="bento-grid">
        {githubProfile && (
          <div className="md:col-span-2 md:row-span-2">
            <GitHubCard profile={githubProfile} />
          </div>
        )}

        {leetcodeProfile && (
          <div className="md:col-span-2 md:row-span-1">
            <LeetCodeCard profile={leetcodeProfile} />
          </div>
        )}

        {chessProfile && (
          <div className="md:col-span-2 md:row-span-1">
            <ChessCard profile={chessProfile} />
          </div>
        )}

        {/* Open Source Contributions - Full width bottom piece */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.25 }}
          className="md:col-span-4 glass-card p-6 md:p-8 flex flex-col justify-center border-retro-orange/20"
        >
          <div className="mb-6 select-none">
            <h2 className="font-extrabold text-retro-black dark:text-white text-2xl flex items-center gap-2 mb-2">
              <span className="text-retro-orange text-3xl">★</span> Open-Source Contributions
            </h2>
            <p className="text-sm text-retro-gray dark:text-white/75 font-medium">
              Merged contributions across Spring Cloud AWS, CNCF Backstage, and developer tooling.
            </p>
          </div>

          <ul className="grid sm:grid-cols-2 gap-4">
            {openSourceContributions.map((item) => (
              <li
                key={item.project}
                className="p-4 rounded-xl bg-retro-black/5 dark:bg-white/5 border border-retro-black/10 dark:border-white/5 hover:border-retro-orange/30 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-retro-orange font-extrabold hover:underline inline-flex items-center gap-1.5"
                    >
                      {item.project}
                      <ExternalLinkIcon className="w-3.5 h-3.5" />
                    </a>
                    <span className="text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 shrink-0">
                      {item.badge}
                    </span>
                  </div>
                  <p className="text-xs text-retro-gray dark:text-white/70 font-medium leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </motion.div>
  );
};
