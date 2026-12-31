import { OFFERS_AND_CREDENTIALS } from '../data/portfolioData';

export function CredentialsStrip() {
  return (
    <section className="border-b border-line bg-deep/70" aria-label="Offers and upstream projects">
      <ul className="shell grid gap-x-8 sm:grid-cols-2 lg:grid-cols-3">
        {OFFERS_AND_CREDENTIALS.map((item) => (
          <li
            key={item.org}
            className="flex min-h-12 flex-wrap items-baseline gap-x-3 border-b border-line py-3 last:border-b-0 sm:[&:nth-last-child(-n+2)]:border-b-0 lg:[&:nth-last-child(-n+3)]:border-b-0"
          >
            <span className="text-sm font-medium leading-5 text-fg">{item.org}</span>
            <span className="text-[13px] leading-5 text-fg3">{item.tag}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
