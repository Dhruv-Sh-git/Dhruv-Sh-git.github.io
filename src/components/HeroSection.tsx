import { ArrowUpRight, Download, Gamepad2, Link2 } from 'lucide-react';
import { PROFILE, TELEMETRY_METRICS } from '../data/portfolioData';
import { GithubIcon, LinkedinIcon } from './BrandIcons';
import { VectorTerrainCanvas } from './three/VectorTerrainCanvas';

export function HeroSection() {
  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-slate-800/80 bg-hairline-grid"
    >
      <div className="bg-hero-glow pointer-events-none absolute inset-0" />
      <VectorTerrainCanvas />

      <div className="relative z-10 mx-auto max-w-6xl px-4 pb-10 pt-10 sm:px-6 sm:pb-12 sm:pt-14">
        <div className="max-w-3xl">
          {/* Avatar beside Name */}
          <div className="flex items-center gap-4 sm:gap-6">
            <div className="group relative shrink-0">
              <div className="absolute -inset-0.5 rounded-full bg-gradient-to-tr from-amber-400 via-sky-400 to-emerald-400 opacity-75 blur-[2px] transition-opacity group-hover:opacity-100" />
              <img
                src="/dhruv-avatar.png"
                alt="Dhruv Shaswat"
                className="relative h-20 w-20 rounded-full border-2 border-[#07090e] object-cover shadow-2xl transition-transform duration-300 group-hover:scale-105 sm:h-24 sm:w-24"
              />
            </div>

            <div>
              <h1
                className="text-3xl font-bold tracking-tight text-white sm:text-5xl"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                {PROFILE.name}
              </h1>
              <p className="mt-1 font-mono text-xs text-sky-400 sm:text-sm">
                Full-Stack &amp; AI Systems Engineer · BIT Mesra &apos;27
              </p>
            </div>
          </div>

          <p className="mt-5 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
            {PROFILE.subheadline}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <a
              href="#systems"
              className="inline-flex items-center gap-2 rounded-md bg-sky-400 px-4 py-2 font-mono text-xs font-semibold text-slate-950 shadow-lg shadow-sky-500/20 transition-colors hover:bg-sky-300"
            >
              <span>See What I Built</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>

            <a
              href="#game"
              className="inline-flex items-center gap-2 rounded-md border border-emerald-500/40 bg-emerald-500/10 px-4 py-2 font-mono text-xs font-medium text-emerald-300 transition-colors hover:bg-emerald-500/20"
            >
              <Gamepad2 className="h-3.5 w-3.5" />
              <span>Play 3D Router Game</span>
            </a>

            <a
              href={PROFILE.resumeUrl}
              download="Dhruv_Shaswat_Resume.pdf"
              className="inline-flex items-center gap-2 rounded-md border border-slate-700 px-3.5 py-2 font-mono text-xs text-slate-300 transition-colors hover:border-slate-500 hover:text-white"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Resume.pdf</span>
            </a>
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-5 font-mono text-xs text-slate-400">
            <a
              href={PROFILE.links.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-white"
            >
              <GithubIcon className="h-3.5 w-3.5" />
              <span>github/Dhruv-Sh-git</span>
            </a>
            <a
              href={PROFILE.links.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-white"
            >
              <LinkedinIcon className="h-3.5 w-3.5" />
              <span>linkedin</span>
            </a>
            <a
              href={PROFILE.links.linktree}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-white"
            >
              <Link2 className="h-3.5 w-3.5" />
              <span>linktr.ee</span>
            </a>
          </div>
        </div>

        {/* Clean compact metric bar */}
        <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-slate-800/80 pt-5">
          {TELEMETRY_METRICS.map((metric, idx) => {
            const colors = [
              'text-emerald-400',
              'text-amber-400',
              'text-sky-400',
              'text-violet-400',
            ];
            return (
              <div key={metric.label} className="flex items-baseline gap-2">
                <span className="font-mono text-xl font-bold text-white sm:text-2xl">
                  {metric.value}
                </span>
                <span className={`font-mono text-xs ${colors[idx % colors.length]}`}>
                  {metric.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
