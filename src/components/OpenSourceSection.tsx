import { ArrowUpRight, GitMerge } from 'lucide-react';
import { OPEN_SOURCE_CONTRIBUTIONS } from '../data/portfolioData';
import { GitGraphBgCanvas } from './three/GitGraphBgCanvas';

export function OpenSourceSection() {
  return (
    <section
      id="open-source"
      className="relative overflow-hidden border-b border-slate-800/80 py-10 sm:py-12"
    >
      <GitGraphBgCanvas />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <h2
              className="text-2xl font-bold tracking-tight text-white sm:text-3xl"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Open Source
            </h2>
            <p className="mt-1 text-sm text-slate-400">
              Merged PRs and active upstream work in multi-agent frameworks.
            </p>
          </div>
          <a
            href="https://github.com/Dhruv-Sh-git"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 font-mono text-xs text-emerald-400 hover:text-emerald-300"
          >
            <span>@Dhruv-Sh-git</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>

        {/* PR / Repo Ledger Rows */}
        <div className="mt-6 divide-y divide-slate-800/80 overflow-hidden rounded-xl border border-slate-800/90 bg-[#0b101b]/85 backdrop-blur-sm">
          {OPEN_SOURCE_CONTRIBUTIONS.map((item) => {
            const badgeStyle =
              item.badgeColor === 'cyan'
                ? 'bg-sky-500/15 text-sky-300 border border-sky-500/30'
                : item.badgeColor === 'emerald'
                  ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30'
                  : 'bg-violet-500/15 text-violet-300 border border-violet-500/30';

            return (
              <div
                key={item.repo}
                className="grid gap-4 p-5 transition-colors hover:bg-slate-900/50 lg:grid-cols-12 lg:items-center"
              >
                <div className="lg:col-span-4">
                  <div className="flex items-center gap-2.5">
                    <span className="font-mono text-xs text-slate-400">
                      {item.repo}
                    </span>
                    <span
                      className={`inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded px-2 py-0.5 font-mono text-[11px] font-medium ${badgeStyle}`}
                    >
                      <GitMerge className="h-3 w-3" />
                      {item.status}
                    </span>
                  </div>
                  <h3
                    className="mt-1.5 text-base font-semibold text-white"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    {item.title}
                  </h3>
                </div>

                <div className="lg:col-span-6">
                  <p className="text-sm leading-relaxed text-slate-300">
                    {item.summary}
                  </p>
                </div>

                <div className="flex lg:col-span-2 lg:justify-end">
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 font-mono text-xs text-sky-300 hover:text-sky-200"
                  >
                    <span>View GitHub</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
