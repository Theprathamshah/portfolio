import { useEffect, useState } from 'react';

interface Day {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

// Colours per activity level, light and dark, so the graph follows the site theme.
const LEVEL_CLASS = [
  'bg-retro-black/[0.07] dark:bg-white/[0.07]',
  'bg-emerald-200 dark:bg-emerald-900',
  'bg-emerald-400 dark:bg-emerald-700',
  'bg-emerald-500 dark:bg-emerald-500',
  'bg-emerald-700 dark:bg-emerald-300',
];

/**
 * Last year's GitHub contributions, drawn from the public github-contributions-api JSON
 * (the service no longer serves SVG images). Fetched in the browser after hydration, so
 * pre-rendered HTML and the first client render match; nothing shows if the fetch fails.
 */
export const ContributionGraph = ({ username }: { username: string }) => {
  const [days, setDays] = useState<Day[] | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    fetch(`https://github-contributions-api.jogruber.de/v4/${encodeURIComponent(username)}?y=last`, {
      signal: controller.signal,
    })
      .then((res) => {
        if (!res.ok) throw new Error(String(res.status));
        return res.json() as Promise<{ contributions: Day[] }>;
      })
      .then((json) => setDays(json.contributions))
      .catch((err: unknown) => {
        if (err instanceof Error && err.name === 'AbortError') return;
        setFailed(true);
      });
    return () => controller.abort();
  }, [username]);

  if (failed) return null;

  // Pad the first column so each column is a Sunday–Saturday week, like GitHub's.
  const leading = days?.length ? new Date(`${days[0]!.date}T00:00:00Z`).getUTCDay() : 0;

  return (
    <div className="overflow-x-auto">
      <div
        role="img"
        aria-label={`GitHub contribution graph for ${username} over the last year`}
        className="grid grid-flow-col grid-rows-7 gap-[3px] w-max min-h-[94px]"
      >
        {days && (
          <>
            {Array.from({ length: leading }, (_, i) => (
              <span key={`pad-${i}`} className="w-[10px] h-[10px]" />
            ))}
            {days.map((d) => (
              <span
                key={d.date}
                title={`${d.count} contribution${d.count === 1 ? '' : 's'} on ${d.date}`}
                className={`w-[10px] h-[10px] rounded-[2px] ${LEVEL_CLASS[d.level] ?? LEVEL_CLASS[0]}`}
              />
            ))}
          </>
        )}
      </div>
    </div>
  );
};
