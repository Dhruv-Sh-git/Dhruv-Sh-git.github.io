import { ArrowUpRight, ChevronDown, GitMerge } from 'lucide-react';
import {
  MERGED_PR_COUNT,
  OPEN_SOURCE_CONTRIBUTIONS,
  OPEN_SOURCE_IN_REVIEW,
} from '../data/portfolioData';
import { SectionHeader } from './SectionHeader';

export function OpenSourceSection() {
  return (
    <section id="open-source" className="border-b border-line py-16 sm:py-24">
      <div className="shell">
        <SectionHeader
          title="Open source"
          lede={`${MERGED_PR_COUNT} pull requests merged across ${OPEN_SOURCE_CONTRIBUTIONS.length} upstream projects in AI agents, data and cloud infrastructure.`}
          aside={
            <a
              href="https://github.com/pulls?q=is%3Apr+author%3ADhruv-Sh-git+is%3Amerged"
              target="_blank"
              rel="noreferrer"
              className="link"
            >
              <span>All merged pull requests</span>
              <ArrowUpRight className="h-4 w-4 text-fg2" strokeWidth={1.5} />
            </a>
          }
        />

        {/* One row per project, opening to its merged pull requests */}
        <div className="mt-10 border-y border-line">
          {OPEN_SOURCE_CONTRIBUTIONS.map((item) => (
            <details
              key={item.repo}
              className="group relative border-b border-line last:border-b-0"
              style={{ ['--hue' as string]: item.color }}
            >
              <span
                className="absolute -left-4 top-3 bottom-3 hidden w-[3px] origin-center scale-y-0 rounded-full bg-[var(--hue)] shadow-[0_0_16px_var(--hue)] transition-transform duration-300 ease-out group-hover:scale-y-100 group-open:scale-y-100 sm:block"
                aria-hidden="true"
              />
              <summary className="grid list-none gap-x-6 gap-y-3 py-5 transition-colors duration-150 ease-out hover:bg-card/70 sm:-mx-4 sm:px-4 lg:grid-cols-12 lg:items-center">
                <div className="flex min-w-0 items-center gap-3 lg:col-span-4">
                  <img
                    src={`https://github.com/${item.repo.split('/')[0]}.png?size=80`}
                    alt=""
                    width={36}
                    height={36}
                    loading="lazy"
                    className="h-9 w-9 shrink-0 rounded-lg bg-raised"
                  />
                  <div className="min-w-0">
                    <h3 className="text-base font-medium leading-6 text-fg">{item.title}</h3>
                    <p className="meta break-words">
                      {item.repo} · {item.language}
                    </p>
                  </div>
                </div>

                <p className="text-sm leading-[22px] text-fg2 lg:col-span-6">{item.summary}</p>

                <div className="flex items-center justify-between gap-3 lg:col-span-2 lg:justify-end">
                  <span className="pr text-[var(--hue)]">
                    <GitMerge className="h-4 w-4" strokeWidth={1.5} />
                    {item.mergedPrs.length} merged
                  </span>
                  <ChevronDown
                    className="h-4 w-4 shrink-0 text-fg3 transition-transform duration-200 ease-out group-open:rotate-180"
                    strokeWidth={1.5}
                  />
                </div>
              </summary>

              <ul className="grid gap-x-8 pb-6 lg:grid-cols-2 lg:pl-12">
                {item.mergedPrs.map((pr) => (
                  <li key={pr.number}>
                    <a
                      href={`https://github.com/${item.repo}/pull/${pr.number}`}
                      target="_blank"
                      rel="noreferrer"
                      className="flex gap-3 py-2 text-sm leading-5 text-fg2 transition-colors duration-150 ease-out hover:text-fg"
                    >
                      <span className="pr w-14 shrink-0 text-[var(--hue)]">#{pr.number}</span>
                      <span>{pr.title}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </details>
          ))}
        </div>

        <div className="mt-12 grid grid-cols-1 gap-x-8 gap-y-4 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h3 className="text-base font-medium leading-6 text-fg">In review</h3>
            <p className="mt-1 text-sm leading-5 text-fg2">
              Pull requests submitted to {OPEN_SOURCE_IN_REVIEW.length} more projects, not merged yet.
            </p>
          </div>
          <div className="min-w-0 lg:col-span-8">
            <div className="overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
              <ul className="marquee">
                {[...OPEN_SOURCE_IN_REVIEW, ...OPEN_SOURCE_IN_REVIEW].map((project, i) => (
                  <li key={`${project.repo}-${i}`} className="pr-3" aria-hidden={i >= OPEN_SOURCE_IN_REVIEW.length}>
                    <a
                      href={`https://github.com/${project.repo}/pulls?q=${encodeURIComponent('is:pr author:Dhruv-Sh-git')}`}
                      target="_blank"
                      rel="noreferrer"
                      tabIndex={i >= OPEN_SOURCE_IN_REVIEW.length ? -1 : undefined}
                      className="flex h-9 items-center gap-2 whitespace-nowrap rounded-full border border-line bg-card/70 px-4 text-sm leading-5 text-fg2 transition-colors duration-150 ease-out hover:border-violet hover:text-fg"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-cyan" />
                      {project.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <p className="mt-6 max-w-xl text-sm leading-[22px] text-fg2">
              I also build and maintain my own full-stack, AI-agent and competitive-programming
              repositories, and mentor student developers.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
