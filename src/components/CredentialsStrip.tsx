import { Award, GitPullRequest } from 'lucide-react';
import { OFFERS_AND_CREDENTIALS } from '../data/portfolioData';

export function CredentialsStrip() {
  return (
    <section className="border-b border-slate-800/80 bg-[#090d16] py-5">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {OFFERS_AND_CREDENTIALS.map((item) => {
            const isOffer = item.type === 'Job Offer';
            return (
              <div
                key={item.org}
                className="flex items-center gap-2.5 rounded-lg border border-slate-800/90 bg-[#0d121d] px-3.5 py-2"
              >
                {isOffer ? (
                  <Award className="h-4 w-4 shrink-0 text-amber-400" />
                ) : (
                  <GitPullRequest className="h-4 w-4 shrink-0 text-emerald-400" />
                )}
                <div className="flex flex-wrap items-baseline gap-x-2">
                  <span className="text-sm font-semibold text-white">
                    {item.org}
                  </span>
                  <span
                    className={`font-mono text-[11px] ${
                      isOffer ? 'text-amber-300' : 'text-emerald-300'
                    }`}
                  >
                    {item.tag}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
