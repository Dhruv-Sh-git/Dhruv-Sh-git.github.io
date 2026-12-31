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
            <details key={item.repo} className="group border-b border-line last:border-b-0">
              <summary className="grid list-none gap-x-6 gap-y-3 py-5 transition-colors duration-150 ease-out hover:bg-card sm:-mx-4 sm:px-4 lg:grid-cols-12 lg:items-center">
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
                  <span className="pr">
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
                      <span className="pr w-14 shrink-0">#{pr.number}</span>
                      <span>{pr.title}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </details>
          ))}
        </div>

        <div className="mt-12 grid gap-x-8 gap-y-4 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h3 className="text-base font-medium leading-6 text-fg">In review</h3>
            <p className="mt-1 text-sm leading-5 text-fg2">
              Pull requests submitted to {OPEN_SOURCE_IN_REVIEW.length} more projects, not merged yet.
            </p>
          </div>
          <div className="lg:col-span-8">
            <ul className="flex flex-wrap gap-x-5 gap-y-2">
              {OPEN_SOURCE_IN_REVIEW.map((project) => (
                <li key={project.repo}>
                  <a
                    href={`https://github.com/${project.repo}/pulls?q=${encodeURIComponent('is:pr author:Dhruv-Sh-git')}`}
                    target="_blank"
                    rel="noreferrer"
                    className="text-sm leading-6 text-fg2 underline decoration-line2 underline-offset-4 transition-colors duration-150 ease-out hover:text-fg"
                  >
                    {project.name}
                  </a>
                </li>
              ))}
            </ul>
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
