import { useEffect, useMemo, useState } from 'react';
import {
  Check,
  Copy,
  ExternalLink,
  FileText,
  Search,
  Terminal,
  X,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
}

interface CommandItem {
  id: string;
  label: string;
  category: string;
  action: () => void;
  hint?: string;
}

export function CommandPalette({ open, onClose }: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    if (!open) {
      setQuery('');
      setCopiedEmail(false);
    }
  }, [open]);

  const items: CommandItem[] = useMemo(
    () => [
      {
        id: 'nav-oss',
        label: 'Jump to Open Source (Apache, Kubernetes, Microsoft, NVIDIA)',
        category: 'Navigation',
        hint: '#open-source',
        action: () => {
          document.getElementById('open-source')?.scrollIntoView({ behavior: 'smooth' });
          onClose();
        },
      },
      {
        id: 'nav-exp',
        label: 'Jump to Experience (HireNeuron & Robolution)',
        category: 'Navigation',
        hint: '#experience',
        action: () => {
          document.getElementById('experience')?.scrollIntoView({ behavior: 'smooth' });
          onClose();
        },
      },
      {
        id: 'nav-sys',
        label: 'Jump to Systems & AgentflowAI (3D)',
        category: 'Navigation',
        hint: '#systems',
        action: () => {
          document.getElementById('systems')?.scrollIntoView({ behavior: 'smooth' });
          onClose();
        },
      },
      {
        id: 'nav-game',
        label: 'Play 3D Gateway Router Mini-Game',
        category: 'Interactive',
        hint: '#game',
        action: () => {
          document.getElementById('game')?.scrollIntoView({ behavior: 'smooth' });
          onClose();
        },
      },
      {
        id: 'nav-comp',
        label: 'Jump to Competitive Programming',
        category: 'Navigation',
        hint: '#competitive',
        action: () => {
          document.getElementById('competitive')?.scrollIntoView({ behavior: 'smooth' });
          onClose();
        },
      },
      {
        id: 'nav-blogs',
        label: 'Jump to Engineering Blogs',
        category: 'Navigation',
        hint: '#blogs',
        action: () => {
          document.getElementById('blogs')?.scrollIntoView({ behavior: 'smooth' });
          onClose();
        },
      },
      {
        id: 'copy-email',
        label: `Copy Email (${PROFILE.email})`,
        category: 'Contact',
        hint: 'Clipboard',
        action: () => {
          navigator.clipboard?.writeText(PROFILE.email);
          setCopiedEmail(true);
          setTimeout(() => onClose(), 650);
        },
      },
      {
        id: 'open-resume',
        label: 'Open / Download Resume PDF',
        category: 'Links',
        hint: 'PDF',
        action: () => {
          window.open(PROFILE.resumeUrl, '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
      {
        id: 'open-github',
        label: 'Open GitHub Profile (Dhruv-Sh-git)',
        category: 'Links',
        hint: 'External',
        action: () => {
          window.open(PROFILE.links.github, '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
      {
        id: 'open-linkedin',
        label: 'Open LinkedIn Profile',
        category: 'Links',
        hint: 'External',
        action: () => {
          window.open(PROFILE.links.linkedin, '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
      {
        id: 'open-agentflow',
        label: 'Launch AgentflowAI Live Demo',
        category: 'Links',
        hint: 'AWS S3',
        action: () => {
          window.open(PROFILE.links.agentflow, '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
    ],
    [onClose]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q)
    );
  }, [items, query]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/70 px-4 pt-24 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg overflow-hidden rounded-xl border border-zinc-800 bg-[#111114] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-zinc-800 px-4 py-3">
          <Search className="h-4 w-4 text-amber-400" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type a command, section, or link..."
            className="w-full bg-transparent text-sm text-white placeholder-slate-500 focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            className="rounded-md p-1 text-slate-400 hover:bg-white/10 hover:text-white"
            aria-label="Close command palette"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-80 overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <div className="py-8 text-center font-mono text-xs text-slate-500">
              No matching commands.
            </div>
          ) : (
            filtered.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={item.action}
                className="flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-left text-sm text-zinc-200 transition-colors hover:bg-amber-400/10 hover:text-amber-300"
              >
                <span className="flex items-center gap-2.5">
                  {item.id === 'copy-email' ? (
                    copiedEmail ? (
                      <Check className="h-4 w-4 text-emerald-400" />
                    ) : (
                      <Copy className="h-4 w-4 text-cyan-400" />
                    )
                  ) : item.id === 'open-resume' ? (
                    <FileText className="h-4 w-4 text-cyan-400" />
                  ) : item.category === 'Links' ? (
                    <ExternalLink className="h-4 w-4 text-slate-400" />
                  ) : (
                    <Terminal className="h-4 w-4 text-slate-400" />
                  )}
                  <span>{item.label}</span>
                </span>
                {item.hint && (
                  <span className="font-mono text-[11px] text-slate-500">
                    {item.hint}
                  </span>
                )}
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
