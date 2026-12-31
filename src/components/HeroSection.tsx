import { lazy } from 'react';
import { ArrowDown, Download } from 'lucide-react';
import {
  MERGED_PR_COUNT,
  OPEN_SOURCE_CONTRIBUTIONS,
  PROFILE,
  TELEMETRY_METRICS,
} from '../data/portfolioData';
import { CountUp } from './CountUp';
import { Lazy3D } from './Lazy3D';

const MergeGraphCanvas = lazy(() => import('./three/MergeGraphCanvas'));

const HEADLINE: [string, boolean][] = [
  ['I', false],
  ['build', false],
  ['multi\u2011agent', true],
  ['backends', true],
  ['and', false],
  ['fix', false],
  ['the', false],
  ['open', true],
  ['source', true],
  ['they', false],
  ['run', false],
  ['on', false],
];

export function HeroSection() {
  return (
    <section id="top" className="relative overflow-hidden border-b border-line">
      <div className="shell grid lg:min-h-[min(calc(100svh-168px),760px)] lg:grid-cols-12 lg:items-center lg:gap-8">
        <div className="relative z-10 animate-rise pb-8 pt-12 sm:pt-16 lg:col-span-6 lg:py-16">
          <div className="flex items-center gap-3">
            <img
              src="/dhruv-avatar.png"
              alt=""
              width={40}
              height={40}
              className="h-10 w-10 rounded-full border border-line2 object-cover"
            />
            <p className="text-sm leading-5 text-fg2">
              <span className="text-fg">{PROFILE.name}</span>
              <br />
              Full-stack and AI systems engineer, BIT Mesra ’27
            </p>
            <span className="ml-2 hidden items-center gap-2 rounded-full border border-line2 bg-card/70 px-3 py-1 text-xs leading-4 text-fg2 sm:inline-flex">
              <span className="live-dot" />
              Shipping upstream
            </span>
          </div>

          <h1 className="mt-8 text-balance text-[40px] font-medium leading-[1.05] tracking-[-0.02em] text-fg sm:text-[56px] sm:tracking-[-0.03em] xl:text-[60px]">
            {HEADLINE.map(([word, bright], i) => (
              <span key={i}>
                <span
                  className={`hero-word ${bright ? 'grad-text' : ''}`}
                  style={{ animationDelay: `${120 + i * 60}ms, 0s` }}
                >
                  {word}
                </span>{' '}
              </span>
            ))}
          </h1>

          <p className="mt-6 max-w-[34rem] text-lg leading-7 text-fg2">
            {MERGED_PR_COUNT} pull requests merged upstream into Apache Iceberg, Kubernetes SIGs,
            Microsoft Agent Framework, NVIDIA NeMo Relay and{' '}
            {OPEN_SOURCE_CONTRIBUTIONS.length - 4} more projects. Job offers from Fidelity
            International and Roinet Solutions.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a href="#systems" className="btn btn-primary">
              <span>See what I built</span>
              <ArrowDown className="h-4 w-4" strokeWidth={1.5} />
            </a>
            <a href={PROFILE.resumeUrl} download="Dhruv_Shaswat_Resume.pdf" className="btn btn-secondary">
              <Download className="h-4 w-4 text-fg2" strokeWidth={1.5} />
              <span>Resume</span>
            </a>
          </div>
        </div>

        {/* The merge graph: bleeds past the column on wide screens, follows the actions on small ones */}
        <div className="relative -mx-5 sm:-mx-8 lg:col-span-6 lg:-ml-8 lg:-mr-8 lg:h-full lg:min-h-[600px] xl:-mr-20">
          <div className="h-[340px] sm:h-[460px] lg:h-full">
            <Lazy3D>
              <MergeGraphCanvas />
            </Lazy3D>
          </div>
          <p className="meta pointer-events-none px-5 pb-6 text-center sm:px-8 lg:absolute lg:bottom-6 lg:left-8 lg:right-8 lg:pb-0 lg:text-right">
            <span className="hidden sm:inline">One dot per merged pull request. Hover for the title, drag to turn</span>
            <span className="sm:hidden">One dot per merged pull request. Tap a dot, drag to turn</span>
          </p>
        </div>
      </div>

      <div className="relative z-10 border-t border-line bg-page/50 backdrop-blur-sm">
        <dl className="shell grid grid-cols-2 gap-x-6 gap-y-6 py-6 sm:grid-cols-3 lg:h-28 lg:grid-cols-5 lg:items-center lg:py-0">
          {TELEMETRY_METRICS.map((metric) => (
            <div key={metric.label} className="flex flex-col-reverse gap-1">
              <dt className="text-[13px] leading-5 text-fg2">{metric.label}</dt>
              <dd className="font-mono text-[28px] font-medium leading-none tabular-nums text-fg">
                <CountUp value={metric.value} />
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
