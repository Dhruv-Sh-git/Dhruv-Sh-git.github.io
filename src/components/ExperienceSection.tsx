import { ArrowUpRight } from 'lucide-react';
import { EXPERIENCE } from '../data/portfolioData';
import { MatrixGridBgCanvas } from './three/MatrixGridBgCanvas';

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="relative overflow-hidden border-b border-slate-800/80 bg-[#090d16] py-10 sm:py-12"
    >
      <MatrixGridBgCanvas />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
        <h2
          className="text-2xl font-bold tracking-tight text-white sm:text-3xl"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          Experience
        </h2>

        <div className="mt-6 space-y-8">
          {EXPERIENCE.map((exp) => (
            <div
              key={exp.company}
              className="grid gap-4 border-l-2 border-sky-400/50 pl-5 sm:grid-cols-12 sm:gap-8"
            >
              <div className="sm:col-span-4">
                <div className="font-mono text-xs text-slate-400">
                  {exp.period}
                </div>
                <h3
                  className="mt-1 text-lg font-bold text-white"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  {exp.company}
                </h3>
                <div className="text-xs font-medium text-amber-300">
                  {exp.subtitle}
                </div>
                <div className="mt-0.5 text-sm text-slate-300">{exp.role}</div>
                {exp.link && (
                  <a
                    href={exp.link}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-2.5 inline-flex items-center gap-1 font-mono text-xs text-sky-300 hover:text-sky-200"
                  >
                    <span>Verify / Live</span>
                    <ArrowUpRight className="h-3 w-3" />
                  </a>
                )}
              </div>

              <div className="sm:col-span-8">
                <ul className="space-y-2 text-sm leading-relaxed text-slate-300">
                  {exp.bullets.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-3.5 flex flex-wrap gap-1.5">
                  {exp.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded border border-slate-800 bg-[#0d121d]/90 px-2 py-0.5 font-mono text-[11px] text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
