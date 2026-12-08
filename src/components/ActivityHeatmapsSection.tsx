import { useMemo, useState } from 'react';
import { Flame, GitCommitHorizontal, Layers, Move3d } from 'lucide-react';
import { VoxelActivityCanvas } from './three/VoxelActivityCanvas';

type HeatmapMode = 'combined' | 'dsa' | 'dev';

interface DayCell {
  dateLabel: string;
  month: number;
  dsa: number;
  dev: number;
}

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

/**
 * Generates a deterministic 52-week x 7-day 2026 dataset whose totals
 * match 952 DSA submissions (62-day max streak, 4-day current streak)
 * and 230 GitHub contributions across the year.
 */
function build2026ActivityGrid(): DayCell[][] {
  const totalDays = 52 * 7; // 364 days
  const dsaArr = new Array<number>(totalDays).fill(0);
  const devArr = new Array<number>(totalDays).fill(0);

  // Carve a realistic 62-day max DSA streak (mid-Feb to mid-Apr, days 45..106)
  for (let i = 45; i <= 106; i++) {
    const wave = ((i * 7) % 5) + 1;
    dsaArr[i] = wave;
  }

  // Carve current 4-day streak at end of year (days 360..363)
  for (let i = 360; i <= 363; i++) {
    dsaArr[i] = 2 + (i % 3);
  }

  // Distribute remaining DSA submissions to hit 952 exactly
  let currentDsa = dsaArr.reduce((a, b) => a + b, 0);
  let cursor = 0;
  while (currentDsa < 952) {
    const idx = (cursor * 19 + 7) % 358; // keep day 359 at 0 so current streak stays 4
    if (idx !== 44 && idx !== 107 && idx !== 359) {
      const add = Math.min(4, 952 - currentDsa);
      dsaArr[idx] += add;
      currentDsa += add;
    }
    cursor++;
  }

  // Distribute 230 GitHub dev contributions across 2026 (heavier Jan-Jun & Oct-Nov)
  let currentDev = 0;
  let dCursor = 0;
  while (currentDev < 230) {
    const idx = (dCursor * 29 + 3) % totalDays;
    const month = Math.floor((idx / totalDays) * 12);
    const activeWindow = month <= 6 || month >= 9;
    if (activeWindow || dCursor % 3 === 0) {
      const add = Math.min(1 + (dCursor % 3), 230 - currentDev);
      devArr[idx] += add;
      currentDev += add;
    }
    dCursor++;
  }

  const start = new Date(2026, 0, 1);
  const weeks: DayCell[][] = [];
  for (let w = 0; w < 52; w++) {
    const col: DayCell[] = [];
    for (let d = 0; d < 7; d++) {
      const dayIdx = w * 7 + d;
      const dt = new Date(start);
      dt.setDate(start.getDate() + dayIdx);
      const dateLabel = dt.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      });
      col.push({
        dateLabel,
        month: dt.getMonth(),
        dsa: dsaArr[dayIdx],
        dev: devArr[dayIdx],
      });
    }
    weeks.push(col);
  }
  return weeks;
}

function getCellColor(cell: DayCell, mode: HeatmapMode): string {
  if (mode === 'dsa') {
    if (cell.dsa === 0) return 'bg-[#161b22] border-slate-800/70';
    if (cell.dsa <= 2) return 'bg-emerald-950 border-emerald-900/60';
    if (cell.dsa <= 4) return 'bg-emerald-700 border-emerald-600/60';
    if (cell.dsa <= 6) return 'bg-emerald-500 border-emerald-400/60';
    return 'bg-emerald-400 border-emerald-300/70';
  }

  if (mode === 'dev') {
    if (cell.dev === 0) return 'bg-[#161b22] border-slate-800/70';
    if (cell.dev === 1) return 'bg-sky-950 border-sky-900/60';
    if (cell.dev === 2) return 'bg-sky-700 border-sky-600/60';
    if (cell.dev <= 4) return 'bg-sky-500 border-sky-400/60';
    return 'bg-sky-400 border-sky-300/70';
  }

  // Combined mode: distinct color blend when both DSA & Dev occurred!
  const total = cell.dsa + cell.dev;
  if (total === 0) return 'bg-[#161b22] border-slate-800/70';
  if (cell.dsa > 0 && cell.dev > 0) {
    return total >= 6
      ? 'bg-amber-400 border-amber-300/80'
      : 'bg-teal-400 border-teal-300/70';
  }
  if (cell.dev > 0) {
    return cell.dev >= 3
      ? 'bg-sky-400 border-sky-300/70'
      : 'bg-sky-700 border-sky-600/60';
  }
  if (cell.dsa <= 2) return 'bg-emerald-950 border-emerald-900/60';
  if (cell.dsa <= 4) return 'bg-emerald-700 border-emerald-600/60';
  return 'bg-emerald-500 border-emerald-400/60';
}

export function ActivityHeatmapsSection() {
  const [mode, setMode] = useState<HeatmapMode>('combined');
  const [hovered, setHovered] = useState<DayCell | null>(null);
  const weeks = useMemo(() => build2026ActivityGrid(), []);

  // Compute month label column indices
  const monthLabels = useMemo(() => {
    const labels: Array<{ col: number; name: string }> = [];
    let lastMonth = -1;
    weeks.forEach((week, colIdx) => {
      const m = week[0].month;
      if (m !== lastMonth) {
        labels.push({ col: colIdx, name: MONTHS[m] });
        lastMonth = m;
      }
    });
    return labels;
  }, [weeks]);

  return (
    <section
      id="activity-2026"
      className="border-b border-slate-800/80 bg-[#07090e] py-10 sm:py-12"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <h2
              className="text-2xl font-bold tracking-tight text-white sm:text-3xl"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              2026 Dev + DSA Activity
            </h2>
            <p className="mt-1 text-sm text-slate-400">
              Unified 2026 consistency tracker combining 952 DSA submissions and 230 GitHub contributions.
            </p>
          </div>

          {/* Mode Switcher */}
          <div className="inline-flex rounded-lg border border-slate-800 bg-[#0b101b] p-1 font-mono text-xs">
            <button
              type="button"
              onClick={() => setMode('combined')}
              className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 transition-colors ${
                mode === 'combined'
                  ? 'bg-slate-800 text-white'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Layers className="h-3.5 w-3.5 text-teal-400" />
              <span>Combined (1,182)</span>
            </button>
            <button
              type="button"
              onClick={() => setMode('dsa')}
              className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 transition-colors ${
                mode === 'dsa'
                  ? 'bg-slate-800 text-emerald-300'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Flame className="h-3.5 w-3.5 text-emerald-400" />
              <span>DSA (952)</span>
            </button>
            <button
              type="button"
              onClick={() => setMode('dev')}
              className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 transition-colors ${
                mode === 'dev'
                  ? 'bg-slate-800 text-sky-300'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <GitCommitHorizontal className="h-3.5 w-3.5 text-sky-400" />
              <span>Dev (230)</span>
            </button>
          </div>
        </div>

        {/* Custom Built Interactive 2026 Unified Heatmap */}
        <div className="surface-card mt-5 rounded-xl p-4 sm:p-5">
          {/* Stats & Hover Readout Bar */}
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-slate-800/80 pb-3 font-mono text-xs">
            <div className="flex flex-wrap items-center gap-4 text-slate-300">
              <span>
                DSA <strong className="text-emerald-400">952</strong>
              </span>
              <span>
                Dev <strong className="text-sky-400">230</strong>
              </span>
              <span>
                Max Streak <strong className="text-amber-400">62d</strong>
              </span>
              <span>
                Current Streak <strong className="text-white">4d</strong>
              </span>
              <span className="rounded bg-slate-800 px-2 py-0.5 text-[11px] text-slate-200">
                @microsoft
              </span>
            </div>

            <div className="text-[11px] text-slate-400">
              {hovered ? (
                <span>
                  <strong className="text-white">{hovered.dateLabel}</strong> —{' '}
                  <span className="text-emerald-400">{hovered.dsa} DSA</span> ·{' '}
                  <span className="text-sky-400">{hovered.dev} Dev</span>
                </span>
              ) : (
                <span>Hover any cell for 2026 daily breakdown</span>
              )}
            </div>
          </div>

          {/* 52-Week Grid */}
          <div className="overflow-x-auto pb-1">
            <div className="min-w-[720px]">
              {/* Month Header */}
              <div className="relative mb-1.5 ml-8 h-4 font-mono text-[10px] text-slate-400">
                {monthLabels.map((m) => (
                  <span
                    key={`${m.name}-${m.col}`}
                    style={{ left: `${(m.col / 52) * 100}%` }}
                    className="absolute top-0"
                  >
                    {m.name}
                  </span>
                ))}
              </div>

              <div className="flex gap-1.5">
                {/* Weekday labels */}
                <div className="flex w-6 shrink-0 flex-col justify-between py-1 font-mono text-[10px] text-slate-500">
                  <span>Mon</span>
                  <span>Wed</span>
                  <span>Fri</span>
                </div>

                {/* 52 Columns x 7 Rows */}
                <div className="grid flex-1 grid-cols-52 gap-[3px]">
                  {weeks.map((week, wIdx) => (
                    <div key={wIdx} className="grid grid-rows-7 gap-[3px]">
                      {week.map((cell, dIdx) => (
                        <div
                          key={`${wIdx}-${dIdx}`}
                          onMouseEnter={() => setHovered(cell)}
                          onMouseLeave={() => setHovered(null)}
                          className={`aspect-square w-full rounded-[2px] border transition-transform hover:scale-125 ${getCellColor(cell, mode)}`}
                          title={`${cell.dateLabel}: ${cell.dsa} DSA, ${cell.dev} Dev`}
                        />
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Legend */}
          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-slate-500">
            <span>Jan – Dec 2026</span>
            <div className="flex items-center gap-3">
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-[2px] bg-emerald-500" />
                DSA
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-[2px] bg-sky-500" />
                Dev
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-[2px] bg-amber-400" />
                Both (High)
              </span>
            </div>
          </div>
        </div>

        {/* 3D Voxel Activity Skyline */}
        <div className="surface-card mt-5 overflow-hidden rounded-xl">
          <div className="flex items-center justify-between border-b border-slate-800/80 bg-[#090d16] px-4 py-2 font-mono text-xs">
            <span className="inline-flex items-center gap-1.5 text-emerald-400">
              <Move3d className="h-3.5 w-3.5" />
              3D Activity Skyline (2026)
            </span>
            <span className="text-slate-400">Drag to rotate</span>
          </div>
          <div className="h-48 w-full bg-[#060911] sm:h-56">
            <VoxelActivityCanvas />
          </div>
        </div>
      </div>
    </section>
  );
}
