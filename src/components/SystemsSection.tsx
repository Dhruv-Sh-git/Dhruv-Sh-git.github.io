import { ArrowUpRight, Move3d, Trophy } from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';
import { ArchitectureCoreCanvas } from './three/ArchitectureCoreCanvas';

export function SystemsSection() {
  const featured = PROJECTS.find((p) => p.featured);
  const secondary = PROJECTS.filter((p) => !p.featured);

  return (
    <section
      id="systems"
      className="border-b border-slate-800/80 py-10 sm:py-12"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <h2
              className="text-2xl font-bold tracking-tight text-white sm:text-3xl"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Projects &amp; Hackathon Wins
            </h2>
            <p className="mt-1 text-sm text-slate-400">
              Multi-agent platforms, AWS microservices, and 16-hour hackathon builds.
            </p>
          </div>
        </div>

        {featured && (
          <div className="surface-card mt-6 overflow-hidden rounded-2xl">
            <div className="grid lg:grid-cols-12">
              <div className="p-6 sm:p-7 lg:col-span-7">
                <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
                  <span className="rounded bg-amber-400/15 px-2 py-0.5 text-amber-300">
                    Flagship Build
                  </span>
                  <span className="text-slate-400">
                    Microservices · AWS ECS · LangGraph
                  </span>
                </div>

                <h3
                  className="mt-3 text-2xl font-bold text-white sm:text-3xl"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  {featured.name}
                </h3>
                <p className="mt-0.5 font-mono text-xs text-sky-300">
                  {featured.tagline}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">
                  {featured.summary}
                </p>

                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  {featured.architecturePillars?.map((pillar) => (
                    <div
                      key={pillar.title}
                      className="rounded-lg border border-slate-800 bg-[#080c14] p-3.5"
                    >
                      <div className="font-mono text-xs font-semibold text-white">
                        {pillar.title}
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-slate-400">
                        {pillar.detail}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="mt-5 flex flex-wrap gap-1.5">
                  {featured.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded border border-slate-800 bg-[#080c14] px-2 py-0.5 font-mono text-[11px] text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-5 flex flex-wrap items-center gap-3">
                  {featured.liveUrl && (
                    <a
                      href={featured.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-md bg-sky-400 px-4 py-2 font-mono text-xs font-semibold text-slate-950 transition-colors hover:bg-sky-300"
                    >
                      <span>Live App</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                  {featured.githubUrl && (
                    <a
                      href={featured.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-md border border-slate-700 px-4 py-2 font-mono text-xs text-slate-300 transition-colors hover:border-slate-500 hover:text-white"
                    >
                      <span>GitHub</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              </div>

              <div className="relative flex min-h-[280px] flex-col justify-between border-t border-slate-800 bg-[#060911] p-4 lg:col-span-5 lg:border-l lg:border-t-0">
                <div className="flex items-center justify-between font-mono text-[11px] text-slate-400">
                  <span className="inline-flex items-center gap-1.5 text-amber-400">
                    <Move3d className="h-3.5 w-3.5" />
                    3D Cluster Topology
                  </span>
                  <span>Drag to rotate</span>
                </div>
                <div className="h-60 w-full sm:h-72 lg:h-full">
                  <ArchitectureCoreCanvas />
                </div>
                <div className="flex items-center justify-between font-mono text-[10px] text-slate-500">
                  <span>API Gateway → Auth · Billing · Agent · Chat</span>
                  <span>Qdrant + Redis + S3</span>
                </div>
              </div>
            </div>
          </div>
        )}

        <div className="mt-5 grid gap-4 md:grid-cols-3">
          {secondary.map((proj, idx) => {
            const borderColors = [
              'border-l-2 border-l-amber-400',
              'border-l-2 border-l-emerald-400',
              'border-l-2 border-l-sky-400',
            ];
            return (
              <article
                key={proj.id}
                className={`surface-card surface-card-hover ${borderColors[idx % borderColors.length]} flex flex-col justify-between rounded-xl p-5`}
              >
                <div>
                  <div className="inline-flex items-center gap-1.5 font-mono text-[11px] text-amber-300">
                    <Trophy className="h-3.5 w-3.5" />
                    <span>{proj.tagline}</span>
                  </div>
                  <h3
                    className="mt-2.5 text-lg font-bold text-white"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    {proj.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">
                    {proj.summary}
                  </p>
                </div>

                <div className="mt-4">
                  <div className="flex flex-wrap gap-1.5">
                    {proj.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded border border-slate-800 bg-[#080c14] px-2 py-0.5 font-mono text-[11px] text-slate-400"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  {proj.liveUrl && (
                    <a
                      href={proj.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-3.5 inline-flex items-center gap-1 font-mono text-xs text-sky-300 hover:text-sky-200"
                    >
                      <span>robolution-bitm.vercel.app</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
