import { ArrowUpRight, ChevronDown, GitMerge, GitPullRequest } from 'lucide-react';
import {
  MERGED_PR_COUNT,
  OPEN_SOURCE_CONTRIBUTIONS,
  OPEN_SOURCE_IN_REVIEW,
} from '../data/portfolioData';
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
              {MERGED_PR_COUNT} pull requests merged across {OPEN_SOURCE_CONTRIBUTIONS.length} upstream projects in AI agents, data, and cloud infrastructure.
            </p>
          </div>
          <a
            href="https://github.com/pulls?q=is%3Apr+author%3ADhruv-Sh-git+is%3Amerged"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 font-mono text-xs text-emerald-400 hover:text-emerald-300"
          >
            <span>@Dhruv-Sh-git</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>

        {/* One row per project; expands to the merged PRs */}
        <div className="mt-6 divide-y divide-slate-800/80 overflow-hidden rounded-xl border border-slate-800/90 bg-[#0b101b]/85 backdrop-blur-sm">
          {OPEN_SOURCE_CONTRIBUTIONS.map((item) => (
            <details key={item.repo} className="group">
              <summary className="grid cursor-pointer list-none gap-3 p-5 transition-colors hover:bg-slate-900/50 lg:grid-cols-12 lg:items-center lg:gap-4 [&::-webkit-details-marker]:hidden">
                <div className="flex min-w-0 items-center gap-3 lg:col-span-4">
                  <img
                    src={`https://github.com/${item.repo.split('/')[0]}.png?size=80`}
                    alt=""
                    loading="lazy"
                    className="h-9 w-9 shrink-0 rounded-md bg-slate-800"
                  />
                  <div className="min-w-0">
                    <h3
                      className="text-base font-semibold text-white"
                      style={{ fontFamily: 'var(--font-display)' }}
                    >
                      {item.title}
                    </h3>
                    <p className="break-words font-mono text-xs text-slate-400">
                      {item.repo} · {item.language}
                    </p>
                  </div>
                </div>

                <p className="text-sm leading-relaxed text-slate-300 lg:col-span-6">
                  {item.summary}
                </p>

                <div className="flex items-center gap-3 lg:col-span-2 lg:justify-end">
                  <span className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded border border-violet-500/30 bg-violet-500/15 px-2 py-0.5 font-mono text-[11px] font-medium text-violet-300">
                    <GitMerge className="h-3 w-3" />
                    {item.mergedPrs.length} merged
                  </span>
                  <ChevronDown className="h-4 w-4 shrink-0 text-slate-400 transition-transform group-open:rotate-180" />
                </div>
              </summary>

              <ul className="grid gap-x-6 gap-y-2 border-t border-slate-800/60 bg-slate-950/40 px-5 py-4 lg:grid-cols-2">
                {item.mergedPrs.map((pr) => (
                  <li key={pr.number}>
                    <a
                      href={`https://github.com/${item.repo}/pull/${pr.number}`}
                      target="_blank"
                      rel="noreferrer"
                      className="flex gap-2.5 text-sm text-slate-300 hover:text-white"
                    >
                      <span className="shrink-0 font-mono text-xs leading-5 text-sky-300">
                        #{pr.number}
                      </span>
                      <span>{pr.title}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </details>
          ))}
        </div>

        <div className="mt-6">
          <h3 className="flex items-center gap-1.5 text-sm font-semibold text-white">
            <GitPullRequest className="h-4 w-4 text-emerald-400" />
            Also contributing to
          </h3>
          <p className="mt-1 text-xs text-slate-400">
            Pull requests submitted upstream, in review.
          </p>
          <ul className="mt-3 flex flex-wrap gap-2">
            {OPEN_SOURCE_IN_REVIEW.map((project) => (
              <li key={project.repo}>
                <a
                  href={`https://github.com/${project.repo}/pulls?q=${encodeURIComponent('is:pr author:Dhruv-Sh-git')}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-block rounded-md border border-slate-800 bg-[#0b101b]/85 px-2.5 py-1 font-mono text-xs text-slate-300 transition-colors hover:border-slate-600 hover:text-white"
                >
                  {project.name}
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm text-slate-400">
            I also build and maintain my own full-stack, AI-agent, and competitive-programming repositories, and mentor student developers.
          </p>
        </div>
      </div>
    </section>
  );
}
