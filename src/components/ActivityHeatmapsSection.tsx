import { lazy, useEffect, useMemo, useState } from 'react';
import snapshot from '../data/contributions.json';
import { Lazy3D } from './Lazy3D';
import { SectionHeader } from './SectionHeader';
import type { ContributionDay } from './three/SkylineCanvas';

const SkylineCanvas = lazy(() => import('./three/SkylineCanvas'));

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const CALENDAR_URL = 'https://github-contributions-api.jogruber.de/v4/Dhruv-Sh-git?y=last';

// Stated totals from the DSA profiles. GitHub figures are computed from the calendar.
const DSA_SUBMISSIONS_2026 = 952;
const DSA_LONGEST_STREAK_DAYS = 62;

const LEVELS = ['bg-raised', 'bg-[#2f7fd6]', 'bg-violet', 'bg-pink', 'bg-accent'];

function formatDay(iso: string) {
  const [y, m, d] = iso.split('-').map(Number);
  return `${MONTHS[m - 1]} ${d}, ${y}`;
}

function summarize(days: ContributionDay[]) {
  let total = 0;
  let active = 0;
  let streak = 0;
  let longest = 0;
  let busiest = 0;
  days.forEach(([, count], i) => {
    total += count;
    if (count > 0) {
      active += 1;
      streak += 1;
      longest = Math.max(longest, streak);
    } else {
      streak = 0;
    }
    if (count > days[busiest][1]) busiest = i;
  });
  return { total, active, longest, busiest };
}

export function ActivityHeatmapsSection() {
  const [days, setDays] = useState<ContributionDay[]>(snapshot.days as ContributionDay[]);
  const [hovered, setHovered] = useState<number | null>(null);

  // The committed snapshot renders first, then the live calendar replaces it.
  useEffect(() => {
    const controller = new AbortController();
    fetch(CALENDAR_URL, { signal: controller.signal })
      .then((res) => (res.ok ? res.json() : null))
      .then((json: { contributions?: { date: string; count: number }[] } | null) => {
        const rows = json?.contributions;
        if (!Array.isArray(rows) || rows.length < 300) return;
        setDays(rows.map((row) => [row.date, row.count]));
      })
      .catch(() => {});
    return () => controller.abort();
  }, []);

  const stats = useMemo(() => summarize(days), [days]);
  const max = days[stats.busiest][1] || 1;
  const weeks = Math.ceil(days.length / 7);
  const level = (count: number) => (count === 0 ? 0 : Math.min(4, 1 + Math.floor(Math.sqrt(count / max) * 3.999)));

  const monthLabels = useMemo(() => {
    const labels: { week: number; name: string }[] = [];
    days.forEach(([date], i) => {
      if (date.endsWith('-01')) {
        labels.push({ week: Math.floor(i / 7), name: MONTHS[Number(date.slice(5, 7)) - 1] });
      }
    });
    return labels;
  }, [days]);

  const figures: [string, string][] = [
    ['Contributions', stats.total.toLocaleString('en-US')],
    ['Active days', stats.active.toLocaleString('en-US')],
    ['Longest streak', `${stats.longest} days`],
    [`Busiest day, ${formatDay(days[stats.busiest][0]).split(',')[0]}`, String(max)],
  ];

  const shown = hovered ?? stats.busiest;

  return (
    <section id="activity-2026" className="border-b border-line py-16 sm:py-24">
      <div className="shell">
        <SectionHeader
          title="GitHub activity"
          lede={`${stats.total.toLocaleString('en-US')} contributions in the last 12 months, read from the public GitHub calendar. Alongside it, ${DSA_SUBMISSIONS_2026} DSA submissions in 2026 with a longest streak of ${DSA_LONGEST_STREAK_DAYS} days.`}
          aside={
            <a href="https://github.com/Dhruv-Sh-git" target="_blank" rel="noreferrer" className="link">
              @Dhruv-Sh-git
            </a>
          }
        />

        <div className="mt-10 overflow-hidden spot rounded-2xl border border-line bg-card/80 backdrop-blur-md">
          <dl className="grid grid-cols-2 gap-x-6 gap-y-4 border-b border-line p-5 sm:grid-cols-4 sm:p-6">
            {figures.map(([label, value]) => (
              <div key={label} className="flex flex-col-reverse gap-1">
                <dt className="text-[13px] leading-5 text-fg2">{label}</dt>
                <dd className="font-mono text-xl font-medium leading-7 tabular-nums text-fg">{value}</dd>
              </div>
            ))}
          </dl>

          <div className="relative h-64 bg-deep sm:h-[360px]">
            <Lazy3D>
              <SkylineCanvas days={days} highlight={hovered} onHover={setHovered} />
            </Lazy3D>
            <p className="meta pointer-events-none absolute left-5 top-4 sm:left-6" aria-live="polite">
              <span className="text-fg">{formatDay(days[shown][0])}</span>
              {' · '}
              {days[shown][1]} {days[shown][1] === 1 ? 'contribution' : 'contributions'}
            </p>
          </div>

          <div className="border-t border-line p-5 sm:p-6">
            <div className="overflow-x-auto">
              <div className="min-w-[704px]">
                <div className="meta relative mb-2 h-4" aria-hidden="true">
                  {monthLabels.map((m) => (
                    <span
                      key={`${m.name}-${m.week}`}
                      className="absolute top-0"
                      style={{ left: `${(m.week / weeks) * 100}%` }}
                    >
                      {m.name}
                    </span>
                  ))}
                </div>
                <div
                  className="grid grid-flow-col grid-rows-7 gap-1"
                  style={{ gridTemplateColumns: `repeat(${weeks}, minmax(0, 1fr))` }}
                  onMouseLeave={() => setHovered(null)}
                >
                  {days.map(([date, count], i) => (
                    <div
                      key={date}
                      onMouseEnter={() => setHovered(i)}
                      title={`${formatDay(date)}: ${count}`}
                      className={`aspect-square rounded-[3px] ${LEVELS[level(count)]} ${
                        hovered === i ? 'outline outline-1 outline-offset-1 outline-fg' : ''
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>

            <div className="meta mt-4 flex items-center justify-between gap-4">
              <span>
                {formatDay(days[0][0])} to {formatDay(days[days.length - 1][0])}
              </span>
              <span className="flex items-center gap-1">
                <span className="mr-1">Less</span>
                {LEVELS.map((cls) => (
                  <span key={cls} className={`h-3 w-3 rounded-[3px] ${cls}`} />
                ))}
                <span className="ml-1">More</span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
