import { lazy, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';
import { GithubIcon } from './BrandIcons';
import { Lazy3D } from './Lazy3D';
import { SectionHeader } from './SectionHeader';
import type { ArchNodeId } from './three/ArchitectureCanvas';

const ArchitectureCanvas = lazy(() => import('./three/ArchitectureCanvas'));

/** Which parts of the model each architecture note is about. */
const PILLAR_FOCUS: ArchNodeId[][] = [
  ['gateway', 'auth', 'billing', 'agent', 'chat'],
  ['auth', 'billing', 'agent', 'chat', 's3'],
  ['gateway', 'auth', 'redis'],
  ['gateway', 'billing'],
];

export function SystemsSection() {
  const featured = PROJECTS.find((p) => p.featured);
  const secondary = PROJECTS.filter((p) => !p.featured);
  const [pillar, setPillar] = useState<number | null>(null);

  return (
    <section id="systems" className="border-b border-line py-16 sm:py-24">
      <div className="shell">
        <SectionHeader
          title="Projects and hackathon wins"
          lede="Multi-agent platforms, AWS microservices and 16-hour hackathon builds."
        />

        {featured && (
          <article className="mt-10 overflow-hidden spot rounded-2xl border border-line bg-card/80 backdrop-blur-md">
            <div className="grid lg:grid-cols-12">
              <div className="p-6 sm:p-8 lg:col-span-6">
                <p className="meta">{featured.tagline}</p>
                <h3 className="mt-2 text-[28px] font-medium leading-tight tracking-[-0.01em] text-fg sm:text-[32px]">
                  {featured.name}
                </h3>
                <p className="mt-4 text-[15px] leading-6 text-fg2">{featured.summary}</p>

                <ul className="mt-6 border-t border-line">
                  {featured.architecturePillars?.map((item, index) => (
                    <li key={item.title} className="border-b border-line">
                      <button
                        type="button"
                        onMouseEnter={() => setPillar(index)}
                        onMouseLeave={() => setPillar(null)}
                        onFocus={() => setPillar(index)}
                        onBlur={() => setPillar(null)}
                        onClick={() => setPillar((prev) => (prev === index ? null : index))}
                        aria-pressed={pillar === index}
                        className={`-mx-3 block w-[calc(100%+24px)] rounded-lg px-3 py-4 text-left transition-colors duration-150 ease-out ${
                          pillar === index ? 'bg-raised' : ''
                        }`}
                      >
                        <span className="flex items-center gap-2 text-sm font-medium leading-5 text-fg">
                          <span
                            className={`h-1.5 w-1.5 rounded-full transition-colors duration-150 ease-out ${
                              pillar === index ? 'bg-accent' : 'bg-fg3'
                            }`}
                            aria-hidden="true"
                          />
                          {item.title}
                        </span>
                        <span className="mt-1 block pl-3.5 text-sm leading-[22px] text-fg2">
                          {item.detail}
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>

                <p className="meta mt-6 leading-5">{featured.stack.join(' · ')}</p>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  {featured.liveUrl && (
                    <a href={featured.liveUrl} target="_blank" rel="noreferrer" className="btn btn-primary">
                      <span>Open the live app</span>
                      <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
                    </a>
                  )}
                  {featured.githubUrl && (
                    <a href={featured.githubUrl} target="_blank" rel="noreferrer" className="btn btn-secondary">
                      <GithubIcon className="h-4 w-4 text-fg2" />
                      <span>GitHub</span>
                    </a>
                  )}
                </div>
              </div>

              <div className="relative flex h-[420px] flex-col lg:h-auto border-t border-line bg-deep lg:col-span-6 lg:border-l lg:border-t-0">
                <div className="min-h-0 flex-1">
                  <Lazy3D>
                    <ArchitectureCanvas focus={pillar === null ? null : PILLAR_FOCUS[pillar]} />
                  </Lazy3D>
                </div>
                <p className="meta px-6 pb-5 text-center">
                  Select a note to trace it in the model. Drag to turn
                </p>
              </div>
            </div>
          </article>
        )}

        <div className="mt-12 border-t border-line">
          {secondary.map((proj) => (
            <article
              key={proj.id}
              className="grid gap-x-8 gap-y-3 border-b border-line py-6 lg:grid-cols-12"
            >
              <div className="lg:col-span-4">
                <h3 className="text-lg font-medium leading-7 text-fg">{proj.name}</h3>
                <p className="text-sm leading-5 text-fg3">{proj.tagline}</p>
              </div>
              <div className="lg:col-span-8">
                <p className="text-[15px] leading-6 text-fg2">{proj.summary}</p>
                <div className="mt-3 flex flex-wrap items-center gap-x-6 gap-y-2">
                  <p className="meta">{proj.stack.join(' · ')}</p>
                  {proj.liveUrl && (
                    <a href={proj.liveUrl} target="_blank" rel="noreferrer" className="link">
                      <span>{proj.liveUrl.replace(/^https?:\/\//, '').replace(/\/$/, '')}</span>
                      <ArrowUpRight className="h-4 w-4 text-fg2" strokeWidth={1.5} />
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
