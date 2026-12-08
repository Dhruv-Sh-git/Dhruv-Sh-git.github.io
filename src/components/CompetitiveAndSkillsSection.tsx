import { ArrowUpRight } from 'lucide-react';
import {
  COMPETITIVE_PROFILES,
  EDUCATION,
  SKILLS_MATRIX,
} from '../data/portfolioData';
import { ParticleWaveBgCanvas } from './three/ParticleWaveBgCanvas';

export function CompetitiveAndSkillsSection() {
  return (
    <>
      <section
        id="competitive"
        className="relative overflow-hidden border-b border-slate-800/80 py-10 sm:py-12"
      >
        <ParticleWaveBgCanvas />

        <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <h2
                className="text-2xl font-bold tracking-tight text-white sm:text-3xl"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                Competitive Programming
              </h2>
              <p className="mt-1 text-sm text-slate-400">
                1,000+ DSA problems solved across LeetCode, Codeforces &amp; Codolio.
              </p>
            </div>
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {COMPETITIVE_PROFILES.map((cp) => {
              const badgeColor =
                cp.accent === 'amber'
                  ? 'bg-amber-400/15 text-amber-300 border border-amber-400/30'
                  : cp.accent === 'cyan'
                    ? 'bg-sky-400/15 text-sky-300 border border-sky-400/30'
                    : 'bg-emerald-400/15 text-emerald-300 border border-emerald-400/30';

              return (
                <a
                  key={cp.platform}
                  href={cp.url}
                  target="_blank"
                  rel="noreferrer"
                  className="surface-card surface-card-hover group rounded-xl p-5 backdrop-blur-sm"
                >
                  <div className="flex items-center justify-between font-mono text-xs">
                    <span className="text-slate-400">{cp.platform}</span>
                    <span className={`rounded px-2 py-0.5 text-[11px] ${badgeColor}`}>
                      {cp.badge}
                    </span>
                  </div>

                  <div
                    className="mt-3 font-mono text-3xl font-bold text-white"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    {cp.rating}
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                    {cp.highlight}
                  </p>

                  <div className="mt-4 inline-flex items-center gap-1 font-mono text-xs text-sky-300 group-hover:text-sky-200">
                    <span>Open Profile</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </div>
                </a>
              );
            })}
          </div>
        </div>
      </section>

      <section id="skills" className="border-b border-slate-800/80 bg-[#090d16] py-10 sm:py-12">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid gap-8 lg:grid-cols-2 lg:items-start">
            <div>
              <h2
                className="text-2xl font-bold tracking-tight text-white sm:text-3xl"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                Tech Stack &amp; Fundamentals
              </h2>

              <div className="mt-5 divide-y divide-slate-800/80 overflow-hidden rounded-xl border border-slate-800/90 bg-[#0d121d]">
                {SKILLS_MATRIX.map((group) => (
                  <div key={group.category} className="p-4 sm:flex sm:items-start sm:gap-4">
                    <h3 className="w-36 shrink-0 font-mono text-xs font-semibold text-amber-400">
                      {group.category}
                    </h3>
                    <div className="mt-2 flex flex-wrap gap-1.5 sm:mt-0">
                      {group.items.map((skill) => (
                        <span
                          key={skill}
                          className="rounded border border-slate-800 bg-[#080c14] px-2 py-0.5 font-mono text-[11px] text-slate-300"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h2
                className="text-2xl font-bold tracking-tight text-white sm:text-3xl"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                Education
              </h2>

              <div className="mt-5 space-y-3">
                {EDUCATION.map((edu) => (
                  <div
                    key={edu.degree}
                    className="surface-card rounded-xl p-4"
                  >
                    <div className="flex items-center justify-between gap-2 font-mono text-xs">
                      <span className="text-emerald-400">{edu.score}</span>
                      <span className="text-slate-500">{edu.year}</span>
                    </div>
                    <h3 className="mt-1.5 text-base font-semibold text-white">
                      {edu.institution}
                    </h3>
                    <p className="mt-0.5 text-xs text-slate-400">{edu.degree}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
