import { ArrowUpRight } from 'lucide-react';
import { EXPERIENCE } from '../data/portfolioData';
import { SectionHeader } from './SectionHeader';

export function ExperienceSection() {
  return (
    <section id="experience" className="border-b border-line bg-deep/60 py-16 sm:py-24">
      <div className="shell">
        <SectionHeader title="Experience" />

        <div className="mt-10 border-t border-line">
          {EXPERIENCE.map((exp) => (
            <article
              key={exp.company}
              className="grid gap-x-8 gap-y-6 border-b border-line py-8 lg:grid-cols-12"
            >
              <div className="lg:col-span-4">
                <p className="meta">{exp.period}</p>
                <h3 className="mt-2 text-xl font-medium leading-7 text-fg">{exp.company}</h3>
                <p className="mt-1 text-sm leading-5 text-fg2">{exp.role}</p>
                <p className="text-sm leading-5 text-fg3">{exp.subtitle}</p>
                {exp.link && (
                  <a href={exp.link} target="_blank" rel="noreferrer" className="link mt-4">
                    <span>{exp.link.includes('drive.google') ? 'Verify' : 'Live site'}</span>
                    <ArrowUpRight className="h-4 w-4 text-fg2" strokeWidth={1.5} />
                  </a>
                )}
              </div>

              <div className="lg:col-span-8">
                <ul className="space-y-3 text-[15px] leading-6 text-fg2">
                  {exp.bullets.map((bullet) => (
                    <li key={bullet} className="flex gap-3">
                      <span className="mt-[11px] h-px w-3 shrink-0 bg-fg3" aria-hidden="true" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
                <p className="meta mt-6 pl-6">{exp.stack.join(' · ')}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
