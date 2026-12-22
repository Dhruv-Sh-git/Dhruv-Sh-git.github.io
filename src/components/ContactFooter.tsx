import { useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Link2,
  Mail,
  Phone,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { GithubIcon, LinkedinIcon } from './BrandIcons';
import { NeuralDNAHelixCanvas } from './three/NeuralDNAHelixCanvas';

export function ContactFooter() {
  const [copied, setCopied] = useState<'email' | 'phone' | null>(null);

  const handleCopy = (value: string, type: 'email' | 'phone') => {
    navigator.clipboard?.writeText(value);
    setCopied(type);
    setTimeout(() => setCopied(null), 1600);
  };

  return (
    <footer id="contact" className="relative overflow-hidden bg-[#07090e] py-10">
      <NeuralDNAHelixCanvas />
      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
        <div className="surface-card rounded-2xl p-6 sm:p-10">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <h2
                className="text-2xl font-bold tracking-tight text-white sm:text-3xl"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                Get in touch.
              </h2>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-zinc-400">
                Always up for talking distributed systems, multi-agent engineering, or open-source work on projects like Apache Iceberg, Microsoft Agent Framework, and NVIDIA NeMo Relay.
              </p>
            </div>

            <div className="space-y-3 lg:col-span-5">
              <div className="flex items-center justify-between rounded-lg border border-zinc-800 bg-zinc-950 px-4 py-2.5">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="flex items-center gap-2.5 font-mono text-xs text-zinc-200 hover:text-amber-400"
                >
                  <Mail className="h-4 w-4 text-amber-400" />
                  <span>{PROFILE.email}</span>
                </a>
                <button
                  type="button"
                  onClick={() => handleCopy(PROFILE.email, 'email')}
                  className="rounded p-1 text-zinc-400 hover:bg-zinc-800 hover:text-white"
                  aria-label="Copy email address"
                >
                  {copied === 'email' ? (
                    <Check className="h-4 w-4 text-emerald-400" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                </button>
              </div>

              <div className="flex items-center justify-between rounded-lg border border-zinc-800 bg-zinc-950 px-4 py-2.5">
                <a
                  href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}
                  className="flex items-center gap-2.5 font-mono text-xs text-zinc-200 hover:text-amber-400"
                >
                  <Phone className="h-4 w-4 text-emerald-400" />
                  <span>{PROFILE.phone}</span>
                </a>
                <button
                  type="button"
                  onClick={() => handleCopy(PROFILE.phone, 'phone')}
                  className="rounded p-1 text-zinc-400 hover:bg-zinc-800 hover:text-white"
                  aria-label="Copy phone number"
                >
                  {copied === 'phone' ? (
                    <Check className="h-4 w-4 text-emerald-400" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                </button>
              </div>

              <div className="flex flex-wrap gap-2 pt-1">
                <a
                  href={PROFILE.links.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-md border border-zinc-800 bg-zinc-950 px-3 py-1.5 font-mono text-xs text-zinc-300 hover:border-zinc-600 hover:text-white"
                >
                  <GithubIcon className="h-3.5 w-3.5" />
                  <span>GitHub</span>
                  <ArrowUpRight className="h-3 w-3" />
                </a>
                <a
                  href={PROFILE.links.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-md border border-zinc-800 bg-zinc-950 px-3 py-1.5 font-mono text-xs text-zinc-300 hover:border-zinc-600 hover:text-white"
                >
                  <LinkedinIcon className="h-3.5 w-3.5" />
                  <span>LinkedIn</span>
                  <ArrowUpRight className="h-3 w-3" />
                </a>
                <a
                  href={PROFILE.links.linktree}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-md border border-zinc-800 bg-zinc-950 px-3 py-1.5 font-mono text-xs text-zinc-300 hover:border-zinc-600 hover:text-white"
                >
                  <Link2 className="h-3.5 w-3.5" />
                  <span>LinkTree</span>
                  <ArrowUpRight className="h-3 w-3" />
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-zinc-800/80 pt-6 font-mono text-xs text-zinc-500 sm:flex-row">
          <span>
            {PROFILE.name} · Built with React, TypeScript, Tailwind &amp; Three.js
          </span>
          <span>BIT Mesra · ECE &apos;27</span>
        </div>
      </div>
    </footer>
  );
}
