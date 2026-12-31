import { ArrowUpRight } from 'lucide-react';
import { COMPETITIVE_PROFILES, EDUCATION, SKILLS_MATRIX } from '../data/portfolioData';
import { SectionHeader } from './SectionHeader';

export function CompetitiveAndSkillsSection() {
  return (
    <>
      <section id="competitive" className="border-b border-line py-16 sm:py-24">
        <div className="shell">
          <SectionHeader
            title="Competitive programming"
            lede="1,000+ DSA problems solved across LeetCode, Codeforces and Codolio."
          />

          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {COMPETITIVE_PROFILES.map((cp) => (
              <a
                key={cp.platform}
                href={cp.url}
                target="_blank"
                rel="noreferrer"
                className="group flex flex-col spot rounded-2xl border border-line bg-card/80 backdrop-blur-md p-6 transition-colors duration-150 ease-out hover:border-line2"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="text-sm leading-5 text-fg2">{cp.platform}</span>
                  <ArrowUpRight
                    className="h-4 w-4 text-fg3 transition-colors duration-150 ease-out group-hover:text-fg"
                    strokeWidth={1.5}
                  />
                </div>
                <div className="mt-6 font-mono text-[32px] font-medium leading-none tabular-nums text-fg">
                  {cp.rating}
                </div>
                <p className="mt-3 text-sm leading-5 text-fg">{cp.badge}</p>
                <p className="mt-1 text-sm leading-5 text-fg3">{cp.highlight}</p>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section id="skills" className="border-b border-line bg-deep/60 py-16 sm:py-24">
        <div className="shell grid gap-x-12 gap-y-16 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="h-section">Tech stack and fundamentals</h2>
            <dl className="mt-10 border-t border-line">
              {SKILLS_MATRIX.map((group) => (
                <div key={group.category} className="grid gap-x-6 gap-y-1 border-b border-line py-4 sm:grid-cols-12">
                  <dt className="text-sm leading-6 text-fg3 sm:col-span-4">{group.category}</dt>
                  <dd className="text-[15px] leading-6 text-fg sm:col-span-8">{group.items.join(', ')}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="lg:col-span-5">
            <h2 className="h-section">Education</h2>
            <ul className="mt-10 border-t border-line">
              {EDUCATION.map((edu) => (
                <li key={edu.degree} className="border-b border-line py-4">
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="text-[15px] font-medium leading-6 text-fg">{edu.institution}</h3>
                    <span className="meta shrink-0">{edu.year}</span>
                  </div>
                  <div className="flex items-baseline justify-between gap-4">
                    <p className="text-sm leading-5 text-fg2">{edu.degree}</p>
                    <span className="shrink-0 font-mono text-sm leading-5 tabular-nums text-fg">{edu.score}</span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
