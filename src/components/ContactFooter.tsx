import { useState } from 'react';
import { ArrowUpRight, Check, Copy, Link2, Mail, Phone } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { GithubIcon, LinkedinIcon } from './BrandIcons';

export function ContactFooter() {
  const [copied, setCopied] = useState<'email' | 'phone' | null>(null);

  const handleCopy = (value: string, type: 'email' | 'phone') => {
    navigator.clipboard?.writeText(value);
    setCopied(type);
    setTimeout(() => setCopied(null), 1600);
  };

  const rows = [
    { type: 'email' as const, icon: Mail, value: PROFILE.email, href: `mailto:${PROFILE.email}`, label: 'Copy email address' },
    {
      type: 'phone' as const,
      icon: Phone,
      value: PROFILE.phone,
      href: `tel:${PROFILE.phone.replace(/\s+/g, '')}`,
      label: 'Copy phone number',
    },
  ];

  const links = [
    { label: 'GitHub', href: PROFILE.links.github, icon: GithubIcon },
    { label: 'LinkedIn', href: PROFILE.links.linkedin, icon: LinkedinIcon },
    { label: 'Linktree', href: PROFILE.links.linktree, icon: Link2 },
  ];

  return (
    <footer id="contact" className="relative z-10 py-16 sm:py-24">
      <div className="shell">
        <div className="grid gap-x-12 gap-y-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <h2 className="text-[36px] font-medium leading-[1.08] tracking-[-0.02em] text-fg sm:text-[56px] sm:tracking-[-0.03em]">
              Get in <span className="grad-text">touch</span>
            </h2>
            <p className="mt-6 max-w-xl text-lg leading-7 text-fg2">
              Always up for talking distributed systems, multi-agent engineering, or open source work
              on projects like Apache Iceberg, Microsoft Agent Framework and NVIDIA NeMo Relay.
            </p>
          </div>

          <div className="lg:col-span-5">
            <ul className="border-t border-line">
              {rows.map((row) => (
                <li key={row.type} className="flex h-14 items-center justify-between gap-3 border-b border-line">
                  <a
                    href={row.href}
                    className="flex min-w-0 items-center gap-3 font-mono text-sm leading-5 text-fg transition-colors duration-150 ease-out hover:text-accent"
                  >
                    <row.icon className="h-4 w-4 shrink-0 text-fg3" strokeWidth={1.5} />
                    <span className="truncate">{row.value}</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => handleCopy(row.value, row.type)}
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-fg3 transition-colors duration-150 ease-out hover:bg-raised hover:text-fg"
                    aria-label={row.label}
                  >
                    {copied === row.type ? (
                      <Check className="h-4 w-4 text-pos" strokeWidth={1.5} />
                    ) : (
                      <Copy className="h-4 w-4" strokeWidth={1.5} />
                    )}
                  </button>
                </li>
              ))}
            </ul>

            <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
              {links.map((item) => (
                <a key={item.label} href={item.href} target="_blank" rel="noreferrer" className="link">
                  <item.icon className="h-4 w-4 text-fg2" />
                  <span>{item.label}</span>
                  <ArrowUpRight className="h-4 w-4 text-fg3" strokeWidth={1.5} />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col justify-between gap-2 border-t border-line pt-6 text-[13px] leading-5 text-fg3 sm:flex-row">
          <span>{PROFILE.name} · Built with React, TypeScript, Tailwind and Three.js</span>
          <span>BIT Mesra · ECE ’27</span>
        </div>
      </div>
    </footer>
  );
}
